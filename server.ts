import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  VERIFIED_CAREERS,
  VERIFIED_COLLEGES,
  VERIFIED_PATHWAYS,
  VERIFIED_SCHOLARSHIPS,
} from './src/data/verifiedData.ts';
import {
  filterCareers,
  filterColleges,
  filterScholarships,
  validateAssessmentInput,
  validateAssessmentResponseShape,
  validateChatInput,
} from './src/utils/filters.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

export interface GeminiClientLike {
  models: {
    generateContent: (params: Record<string, unknown>) => Promise<{ text?: string }>;
  };
}

export interface CreateAppOptions {
  aiClient?: GeminiClientLike | null;
  enableRateLimit?: boolean;
  rateLimitMax?: number;
}

function defaultGetGeminiClient(): GeminiClientLike | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  }) as unknown as GeminiClientLike;
}

function handleGeminiError(res: Response, err: unknown) {
  const message = err instanceof Error ? err.message : 'Unexpected error communicating with Gemini API.';
  console.error('[Gemini API Error]', message);

  if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') || message.includes('403')) {
    return res.status(502).json({
      error: 'Gemini API authentication failed. Please check the GEMINI_API_KEY in Settings > Secrets.',
    });
  }
  if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
    return res.status(429).json({
      error: 'AI guidance request quota reached temporarily. Please wait a moment and try again.',
    });
  }
  return res.status(502).json({
    error: 'Unable to generate AI guidance right now. Please try again in a moment.',
  });
}

function createRateLimiter(maxRequests: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip || 'unknown';
    const now = Date.now();
    const record = hits.get(key);

    if (!record || now > record.resetAt) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (record.count >= maxRequests) {
      return res.status(429).json({
        error: 'Too many requests in a short time. Please wait a minute before trying again.',
      });
    }

    record.count += 1;
    return next();
  };
}

export function createApp(options: CreateAppOptions = {}) {
  const app = express();
  app.disable('x-powered-by');

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '100kb' }));

  // Malformed JSON error handler
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err) {
      return res.status(400).json({ error: 'Invalid JSON payload.' });
    }
    if (
      typeof err === 'object' &&
      err !== null &&
      'type' in err &&
      (err as { type?: unknown }).type === 'entity.too.large'
    ) {
      return res.status(413).json({ error: 'Request payload is too large.' });
    }
    return next(err);
  });

  const resolveAi = () => {
    if ('aiClient' in options) {
      return options.aiClient ?? null;
    }
    return defaultGetGeminiClient();
  };

  const aiRateLimit =
    options.enableRateLimit === false
      ? (_req: Request, _res: Response, next: NextFunction) => next()
      : createRateLimiter(options.rateLimitMax ?? 30, 60_000);

  // Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'CareerPath API' });
  });

  // Verified reference data endpoints
  app.get('/api/pathways', (_req: Request, res: Response) => {
    res.json({
      sourceNote: 'Verified against TSBIE, SBTET Telangana, DGT/NCVT, and national board guidelines.',
      items: VERIFIED_PATHWAYS,
    });
  });

  app.get('/api/careers', (req: Request, res: Response) => {
    const domain = typeof req.query.domain === 'string' ? req.query.domain : '';
    const q = typeof req.query.q === 'string' ? req.query.q : '';
    const items = filterCareers(VERIFIED_CAREERS, { domain, q });
    res.json({ items });
  });

  app.get('/api/colleges', (req: Request, res: Response) => {
    const state = typeof req.query.state === 'string' ? req.query.state : '';
    const district = typeof req.query.district === 'string' ? req.query.district : '';
    const course = typeof req.query.course === 'string' ? req.query.course : '';
    const q = typeof req.query.q === 'string' ? req.query.q : '';
    const items = filterColleges(VERIFIED_COLLEGES, { state, district, course, q });
    res.json({ items });
  });

  app.get('/api/scholarships', (req: Request, res: Response) => {
    const providerType = typeof req.query.providerType === 'string' ? req.query.providerType : '';
    const q = typeof req.query.q === 'string' ? req.query.q : '';
    const items = filterScholarships(VERIFIED_SCHOLARSHIPS, { providerType, q });
    res.json({ items });
  });

  // AI Career Assessment Endpoint (Gemini API)
  app.post('/api/assessment', aiRateLimit, async (req: Request, res: Response) => {
    const validation = validateAssessmentInput(req.body);
    if (!validation.ok) {
      return res.status(400).json({ error: validation.error });
    }

    const ai = resolveAi();
    if (!ai) {
      return res.status(503).json({
        error: 'Gemini AI guidance is currently unavailable because the server API key is not configured.',
      });
    }

    const {
      interests,
      favoriteSubjects,
      strengths,
      workingStyle,
      financialContext,
      locationFocus,
      studentGoalNote,
    } = validation.data;

    const prompt = `A Class 10 student in India (${locationFocus}) has completed a career reflection questionnaire. Provide thoughtful, practical, unbiased post-10th education and career suggestions in simple, encouraging English.

Student profile:
- Interests: ${interests.join(', ')}
- Favourite subjects in 10th: ${favoriteSubjects.join(', ')}
- Personal strengths: ${strengths.join(', ')}
- Preferred working style: ${workingStyle}
- Financial / study timeline priority: ${financialContext || 'Open to all options'}
- Student's own note: ${studentGoalNote || 'None provided'}

Important rules:
1. Recommend 2 to 3 realistic post-10th education pathways from Indian/Telangana options (MPC, BiPC, MEC, CEC, HEC, Polytechnic Diploma, ITI Trades, or Vocational Intermediate).
2. Recommend 3 career areas with clear explanations tied directly to the student's answers.
3. Never invent fake exact college fees, fake scholarship deadlines, or claim this short questionnaire definitively decides the student's future.
4. Keep explanations grounded, practical, and easy for a 15-16 year old student and their parents to understand.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'You are an experienced Indian educational and career counsellor specializing in post-10th pathways (CBSE, ICSE, TSBIE Intermediate, SBTET Polytechnic, ITI, and national entrance routes). Be warm, clear, unbiased, and strictly factual about prerequisites. Never state that a short quiz determines a student’s destiny.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reflectionSummary: {
                type: Type.STRING,
                description: '2-3 sentence summary reflecting the student’s strengths and preferences in encouraging, plain English.',
              },
              disclaimer: {
                type: Type.STRING,
                description: 'A clear reminder that a short assessment is only a starting reflection and does not definitively determine a student’s future.',
              },
              recommendedPathways: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    pathwayCode: {
                      type: Type.STRING,
                      description: 'Short code such as MPC, BiPC, MEC, CEC, HEC, POLYTECHNIC, ITI, or VOCATIONAL.',
                    },
                    pathwayTitle: { type: Type.STRING },
                    whyItFits: {
                      type: Type.STRING,
                      description: 'Clear explanation linking this pathway to the student’s subjects, strengths, and timeline/budget.',
                    },
                    keySubjectsAndExams: {
                      type: Type.STRING,
                      description: 'Core subjects and official entrance exams like TS POLYCET, TG EAPCET, NEET-UG, CLAT, etc.',
                    },
                  },
                  required: ['pathwayCode', 'pathwayTitle', 'whyItFits', 'keySubjectsAndExams'],
                },
              },
              careerSuggestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    careerTitle: { type: Type.STRING },
                    explanation: { type: Type.STRING },
                    nextStepsAfter10th: { type: Type.STRING },
                  },
                  required: ['careerTitle', 'explanation', 'nextStepsAfter10th'],
                },
              },
              practicalQuestionsToExplore: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 practical questions the student can discuss with parents, teachers, or our AI Career Guide next.',
              },
            },
            required: [
              'reflectionSummary',
              'disclaimer',
              'recommendedPathways',
              'careerSuggestions',
              'practicalQuestionsToExplore',
            ],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      let parsed: unknown;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        return res.status(502).json({
          error: 'Received an unexpected response format from AI guidance. Please try again.',
        });
      }

      const validatedResult = validateAssessmentResponseShape(parsed);
      if (!validatedResult) {
        return res.status(502).json({
          error: 'AI response was incomplete. Please try generating your reflection again.',
        });
      }

      return res.json({
        generatedBy: 'Gemini AI Recommendation',
        result: validatedResult,
      });
    } catch (err) {
      return handleGeminiError(res, err);
    }
  });

  // AI Career Chatbot Endpoint (Gemini API)
  app.post('/api/chat', aiRateLimit, async (req: Request, res: Response) => {
    const validation = validateChatInput(req.body);
    if (!validation.ok) {
      return res.status(400).json({ error: validation.error });
    }

    const ai = resolveAi();
    if (!ai) {
      return res.status(503).json({
        error: 'Gemini AI chatbot is unavailable because the server API key is not configured.',
      });
    }

    const conversationText = validation.messages
      .map((m) => `${m.role === 'user' ? 'Student' : 'CareerPath Guide'}: ${m.text}`)
      .join('\n\n');

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Here is the ongoing conversation with a student who has completed Class 10 in India. Respond to the student's latest message clearly and practically.\n\n${conversationText}`,
        config: {
          systemInstruction:
            'You are CareerPath AI Guide, a patient, unbiased Indian career counselor helping Class 10 students (especially in Telangana and across India). Write in simple, clear English using short paragraphs and clean bullet points. Cover Indian education options accurately (MPC, BiPC, MEC, CEC, HEC, TSBIE, CBSE/ICSE, TS POLYCET Polytechnic, NCVT ITI, TG EAPCET, NEET-UG, JEE, CLAT, NATA, UCEED, Telangana ePASS, NSP). Never invent exact rupee fees, cutoffs, or application deadlines—if those vary annually, advise checking the official portal (e.g. tsbie.cgg.gov.in, polycet.sbtet.telangana.gov.in, telanganaepass.cgg.gov.in, scholarships.gov.in). Clearly remind students when giving suggestions that personal effort and interests matter more than any single quiz or stream stereotype.',
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        return res.status(502).json({ error: 'Received an empty response from Gemini AI. Please try asking again.' });
      }

      return res.json({
        reply,
        sourceType: 'AI-Generated Guidance',
      });
    } catch (err) {
      return handleGeminiError(res, err);
    }
  });

  // Unknown API routes return structured JSON 404 instead of SPA HTML
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  return app;
}

async function startServer() {
  const app = createApp();

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CareerPath server running on http://0.0.0.0:${PORT}`);
  });
}

if (process.env.VITEST !== 'true') {
  startServer().catch((err) => {
    console.error('Failed to start CareerPath server:', err);
    process.exit(1);
  });
}
