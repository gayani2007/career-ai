import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createApp, type GeminiClientLike } from '../../server';

function makeMockAssessmentAi(payload: unknown): GeminiClientLike {
  return {
    models: {
      generateContent: vi.fn().mockResolvedValue({
        text: typeof payload === 'string' ? payload : JSON.stringify(payload),
      }),
    },
  };
}

function makeValidAssessmentPayload() {
  return {
    interests: ['Building apps, circuits, or solving tech puzzles'],
    favoriteSubjects: ['Mathematics', 'Physics'],
    strengths: ['Logical & analytical problem solving'],
    workingStyle: 'Desk-based analytical or software work',
    financialContext: 'Balanced — open to both state universities and merit scholarships',
    locationFocus: 'Telangana (TSBIE / SSC)',
    studentGoalNote: 'Interested in software development',
  };
}

describe('Backend API Integration & Security Tests', () => {
  describe('GET endpoints and verified data flow', () => {
    const app = createApp({ aiClient: null, enableRateLimit: false });

    it('GET /api/health returns 200 ok', async () => {
      const res = await request(app).get('/api/health');
      expect(res.status).toBe(200);
      expect(res.body).toEqual({ status: 'ok', service: 'CareerPath API' });
    });

    it('sets security headers and hides x-powered-by', async () => {
      const res = await request(app).get('/api/health');
      expect(res.headers['x-powered-by']).toBeUndefined();
      expect(res.headers['x-content-type-options']).toBe('nosniff');
      expect(res.headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    });

    it('GET /api/pathways returns 8 verified post-10th pathways', async () => {
      const res = await request(app).get('/api/pathways');
      expect(res.status).toBe(200);
      expect(res.body.sourceNote).toContain('TSBIE');
      expect(res.body.items).toHaveLength(8);
    });

    it('GET /api/careers supports domain and keyword filtering', async () => {
      const allRes = await request(app).get('/api/careers');
      expect(allRes.status).toBe(200);
      expect(allRes.body.items.length).toBeGreaterThanOrEqual(8);

      const filtered = await request(app).get('/api/careers?domain=Medicine%20%26%20Allied%20Health&q=NEET');
      expect(filtered.status).toBe(200);
      expect(filtered.body.items).toHaveLength(1);
      expect(filtered.body.items[0].id).toBe('medicine-health');
    });

    it('GET /api/colleges filters by state, district, course, and search query', async () => {
      const res = await request(app).get('/api/colleges?state=Telangana&district=Hyderabad&course=Polytechnic');
      expect(res.status).toBe(200);
      expect(res.body.items.length).toBeGreaterThanOrEqual(2);
      expect(
        res.body.items.every(
          (c: { state: string; district: string; streamTags: string[] }) =>
            c.state === 'Telangana' && c.district === 'Hyderabad' && c.streamTags.includes('Polytechnic')
        )
      ).toBe(true);
    });

    it('GET /api/scholarships filters by providerType and keyword', async () => {
      const res = await request(app).get('/api/scholarships?providerType=Government%20(Telangana)');
      expect(res.status).toBe(200);
      expect(res.body.items).toHaveLength(1);
      expect(res.body.items[0].id).toBe('telangana-epass');
    });

    it('returns JSON 404 for unknown /api/* routes instead of HTML fallback', async () => {
      const res = await request(app).get('/api/does-not-exist');
      expect(res.status).toBe(404);
      expect(res.body).toEqual({ error: 'API endpoint not found.' });
    });
  });

  describe('POST /api/assessment', () => {
    it('returns structured AI recommendations for valid input', async () => {
      const mockAi = makeMockAssessmentAi({
        reflectionSummary: 'You have strong quantitative and logical curiosity.',
        disclaimer: 'A short quiz is only a reflection guide and never determines your future.',
        recommendedPathways: [
          {
            pathwayCode: 'MPC',
            pathwayTitle: 'Intermediate MPC',
            whyItFits: 'Matches Mathematics and Physics.',
            keySubjectsAndExams: 'Maths, Physics, Chemistry; TG EAPCET, JEE Main',
          },
        ],
        careerSuggestions: [
          {
            careerTitle: 'Software Engineering',
            explanation: 'Aligns with analytical problem solving.',
            nextStepsAfter10th: 'Take MPC or Computer Engineering Polytechnic.',
          },
        ],
        practicalQuestionsToExplore: ['Should I pick MPC or Polytechnic CSE?'],
      });

      const app = createApp({ aiClient: mockAi, enableRateLimit: false });
      const res = await request(app).post('/api/assessment').send(makeValidAssessmentPayload());

      expect(res.status).toBe(200);
      expect(res.body.generatedBy).toBe('Gemini AI Recommendation');
      expect(res.body.result.recommendedPathways[0].pathwayCode).toBe('MPC');
      expect(mockAi.models.generateContent).toHaveBeenCalledTimes(1);
    });

    it('returns 400 when required fields are missing or whitespace-only', async () => {
      const mockAi = makeMockAssessmentAi({});
      const app = createApp({ aiClient: mockAi, enableRateLimit: false });

      const res = await request(app)
        .post('/api/assessment')
        .send({ interests: ['   '], favoriteSubjects: [], strengths: ['Logic'], workingStyle: '' });

      expect(res.status).toBe(400);
      expect(res.body.error).toContain('Please select at least one');
      expect(mockAi.models.generateContent).not.toHaveBeenCalled();
    });

    it('returns 503 when Gemini API key is not configured', async () => {
      const app = createApp({ aiClient: null, enableRateLimit: false });
      const res = await request(app).post('/api/assessment').send(makeValidAssessmentPayload());

      expect(res.status).toBe(503);
      expect(res.body.error).toContain('not configured');
    });

    it('returns 502 when upstream AI returns invalid JSON or incomplete shape', async () => {
      const badJsonApp = createApp({ aiClient: makeMockAssessmentAi('not json at all'), enableRateLimit: false });
      const res1 = await request(badJsonApp).post('/api/assessment').send(makeValidAssessmentPayload());
      expect(res1.status).toBe(502);

      const incompleteApp = createApp({
        aiClient: makeMockAssessmentAi({ reflectionSummary: 'Only summary' }),
        enableRateLimit: false,
      });
      const res2 = await request(incompleteApp).post('/api/assessment').send(makeValidAssessmentPayload());
      expect(res2.status).toBe(502);
    });

    it('propagates upstream API_KEY_INVALID as 502 and RESOURCE_EXHAUSTED as 429', async () => {
      const invalidKeyAi: GeminiClientLike = {
        models: { generateContent: vi.fn().mockRejectedValue(new Error('403 API_KEY_INVALID')) },
      };
      const quotaAi: GeminiClientLike = {
        models: { generateContent: vi.fn().mockRejectedValue(new Error('429 RESOURCE_EXHAUSTED')) },
      };

      const resKey = await request(createApp({ aiClient: invalidKeyAi, enableRateLimit: false }))
        .post('/api/assessment')
        .send(makeValidAssessmentPayload());
      expect(resKey.status).toBe(502);
      expect(resKey.body.error).toContain('Settings > Secrets');

      const resQuota = await request(createApp({ aiClient: quotaAi, enableRateLimit: false }))
        .post('/api/assessment')
        .send(makeValidAssessmentPayload());
      expect(resQuota.status).toBe(429);
    });
  });

  describe('POST /api/chat', () => {
    it('returns AI guidance reply for valid conversation', async () => {
      const mockAi: GeminiClientLike = {
        models: {
          generateContent: vi.fn().mockResolvedValue({
            text: 'MPC takes 2 years and keeps Engineering, Defence, and Architecture open.',
          }),
        },
      };
      const app = createApp({ aiClient: mockAi, enableRateLimit: false });

      const res = await request(app)
        .post('/api/chat')
        .send({ messages: [{ role: 'user', text: 'Should I choose MPC after 10th?' }] });

      expect(res.status).toBe(200);
      expect(res.body.sourceType).toBe('AI-Generated Guidance');
      expect(res.body.reply).toContain('MPC');
    });

    it('rejects empty messages or non-user final turns with 400', async () => {
      const app = createApp({ aiClient: null, enableRateLimit: false });

      const emptyRes = await request(app).post('/api/chat').send({ messages: [] });
      expect(emptyRes.status).toBe(400);

      const badRoleRes = await request(app)
        .post('/api/chat')
        .send({ messages: [{ role: 'assistant', text: 'Hi' }] });
      expect(badRoleRes.status).toBe(400);
    });

    it('returns 502 if upstream Gemini returns empty text', async () => {
      const emptyAi: GeminiClientLike = {
        models: { generateContent: vi.fn().mockResolvedValue({ text: '   ' }) },
      };
      const app = createApp({ aiClient: emptyAi, enableRateLimit: false });
      const res = await request(app)
        .post('/api/chat')
        .send({ messages: [{ role: 'user', text: 'What is TS POLYCET?' }] });

      expect(res.status).toBe(502);
    });
  });

  describe('Security, Malformed Payloads & Rate Limiting', () => {
    it('handles malformed JSON body gracefully with 400 JSON error', async () => {
      const app = createApp({ aiClient: null, enableRateLimit: false });
      const res = await request(app)
        .post('/api/chat')
        .set('Content-Type', 'application/json')
        .send('{"messages": [invalid json}');

      expect(res.status).toBe(400);
      expect(res.body).toEqual({ error: 'Invalid JSON payload.' });
    });

    it('rejects oversized payload (>100kb) with 413', async () => {
      const app = createApp({ aiClient: null, enableRateLimit: false });
      const hugeText = 'x'.repeat(150_000);
      const res = await request(app)
        .post('/api/chat')
        .send({ messages: [{ role: 'user', text: hugeText }] });

      expect(res.status).toBe(413);
      expect(res.body).toEqual({ error: 'Request payload is too large.' });
    });

    it('enforces per-client rate limiting on AI endpoints', async () => {
      const mockAi: GeminiClientLike = {
        models: { generateContent: vi.fn().mockResolvedValue({ text: 'Helpful guidance.' }) },
      };
      const app = createApp({ aiClient: mockAi, enableRateLimit: true, rateLimitMax: 2 });

      const r1 = await request(app).post('/api/chat').send({ messages: [{ role: 'user', text: 'Q1' }] });
      const r2 = await request(app).post('/api/chat').send({ messages: [{ role: 'user', text: 'Q2' }] });
      const r3 = await request(app).post('/api/chat').send({ messages: [{ role: 'user', text: 'Q3' }] });

      expect(r1.status).toBe(200);
      expect(r2.status).toBe(200);
      expect(r3.status).toBe(429);
      expect(r3.body.error).toContain('Too many requests');
    });
  });
});
