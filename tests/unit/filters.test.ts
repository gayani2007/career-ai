import { describe, expect, it } from 'vitest';
import {
  VERIFIED_CAREERS,
  VERIFIED_COLLEGES,
  VERIFIED_SCHOLARSHIPS,
} from '../../src/data/verifiedData';
import {
  filterCareers,
  filterColleges,
  filterScholarships,
  isSafeExternalUrl,
  validateAssessmentInput,
  validateAssessmentResponseShape,
  validateChatInput,
} from '../../src/utils/filters';

describe('filterCareers', () => {
  it('returns all careers when domain is All and query is empty', () => {
    const result = filterCareers(VERIFIED_CAREERS, { domain: 'All', q: '' });
    expect(result).toHaveLength(VERIFIED_CAREERS.length);
  });

  it('filters accurately by domain and case-insensitive exam query', () => {
    const result = filterCareers(VERIFIED_CAREERS, { domain: 'Law & Public Policy', q: 'clat' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('law-policy');
  });

  it('returns empty array when no careers match query', () => {
    const result = filterCareers(VERIFIED_CAREERS, { domain: 'All', q: 'astronaut_xyz_nonexistent' });
    expect(result).toEqual([]);
  });
});

describe('filterColleges', () => {
  it('filters by state, district, and course tag together', () => {
    const result = filterColleges(VERIFIED_COLLEGES, {
      state: 'Telangana',
      district: 'Hyderabad',
      course: 'Polytechnic',
      q: '',
    });
    expect(result.length).toBeGreaterThanOrEqual(2);
    expect(result.every((c) => c.state === 'Telangana' && c.district === 'Hyderabad')).toBe(true);
  });

  it('matches admission exam or course name via keyword search', () => {
    const result = filterColleges(VERIFIED_COLLEGES, { q: 'UCEED' });
    expect(result.some((c) => c.id === 'iit-hyderabad')).toBe(true);
  });

  it('returns empty list for non-matching district combination', () => {
    const result = filterColleges(VERIFIED_COLLEGES, {
      state: 'Delhi',
      district: 'Hyderabad',
    });
    expect(result).toEqual([]);
  });
});

describe('filterScholarships', () => {
  it('filters Telangana government scholarships accurately', () => {
    const result = filterScholarships(VERIFIED_SCHOLARSHIPS, {
      providerType: 'Government (Telangana)',
    });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('telangana-epass');
  });

  it('matches benefit or provider keywords ignoring surrounding whitespace', () => {
    const result = filterScholarships(VERIFIED_SCHOLARSHIPS, { q: '  AICTE  ' });
    expect(result).toHaveLength(2);
  });
});

describe('validateAssessmentInput', () => {
  it('accepts valid student input and trims/deduplicates arrays', () => {
    const res = validateAssessmentInput({
      interests: ['  Coding  ', 'Coding', ''],
      favoriteSubjects: ['Mathematics', 'Physics'],
      strengths: ['Problem solving'],
      workingStyle: '  Desk-based analytical work  ',
      financialContext: 'Prefer low-fee govt colleges',
      locationFocus: 'Telangana',
      studentGoalNote: 'Interested in software engineering',
    });

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.interests).toEqual(['Coding']);
      expect(res.data.workingStyle).toBe('Desk-based analytical work');
      expect(res.data.locationFocus).toBe('Telangana');
    }
  });

  it('rejects null, array, or missing required fields', () => {
    expect(validateAssessmentInput(null).ok).toBe(false);
    expect(validateAssessmentInput([]).ok).toBe(false);
    expect(
      validateAssessmentInput({
        interests: ['   '],
        favoriteSubjects: ['Maths'],
        strengths: ['Logic'],
        workingStyle: 'Desk',
      }).ok
    ).toBe(false);
    expect(
      validateAssessmentInput({
        interests: ['Science'],
        favoriteSubjects: ['Biology'],
        strengths: ['Observation'],
        workingStyle: '',
      }).ok
    ).toBe(false);
  });

  it('truncates excessively long studentGoalNote to 500 characters', () => {
    const longNote = 'A'.repeat(800);
    const res = validateAssessmentInput({
      interests: ['Science'],
      favoriteSubjects: ['Biology'],
      strengths: ['Observation'],
      workingStyle: 'Lab work',
      studentGoalNote: longNote,
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.studentGoalNote.length).toBe(500);
    }
  });
});

describe('validateChatInput', () => {
  it('accepts valid multi-turn chat ending with a user message and keeps last 12 turns', () => {
    const manyMessages = Array.from({ length: 16 }, (_, idx) => ({
      role: idx % 2 === 0 ? 'assistant' : 'user',
      text: `Message ${idx + 1}`,
    }));
    const res = validateChatInput({ messages: manyMessages });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.messages).toHaveLength(12);
      expect(res.messages[res.messages.length - 1].role).toBe('user');
    }
  });

  it('rejects empty text, non-object bodies, or conversations not ending with user', () => {
    expect(validateChatInput(undefined).ok).toBe(false);
    expect(validateChatInput({ messages: [{ role: 'user', text: '   ' }] }).ok).toBe(false);
    expect(
      validateChatInput({
        messages: [
          { role: 'user', text: 'Hi' },
          { role: 'assistant', text: 'Hello' },
        ],
      }).ok
    ).toBe(false);
  });
});

describe('validateAssessmentResponseShape', () => {
  it('validates complete structured assessment JSON', () => {
    const valid = validateAssessmentResponseShape({
      reflectionSummary: 'You enjoy analytical problem solving.',
      disclaimer: 'A short quiz is only a starting point.',
      recommendedPathways: [
        {
          pathwayCode: 'MPC',
          pathwayTitle: 'Intermediate MPC',
          whyItFits: 'Strong interest in Maths and Physics.',
          keySubjectsAndExams: 'Maths, Physics, Chemistry; TG EAPCET, JEE Main',
        },
      ],
      careerSuggestions: [
        {
          careerTitle: 'Software Engineering',
          explanation: 'Matches logical reasoning.',
          nextStepsAfter10th: 'Choose MPC or Polytechnic CSE.',
        },
      ],
      practicalQuestionsToExplore: ['Should I take MPC or Diploma?'],
    });
    expect(valid).not.toBeNull();
    expect(valid?.recommendedPathways[0].pathwayCode).toBe('MPC');
  });

  it('returns null for malformed or incomplete AI responses', () => {
    expect(validateAssessmentResponseShape(null)).toBeNull();
    expect(validateAssessmentResponseShape({ reflectionSummary: '' })).toBeNull();
    expect(
      validateAssessmentResponseShape({
        reflectionSummary: 'Summary',
        disclaimer: 'Disclaimer',
        recommendedPathways: [],
        careerSuggestions: [],
      })
    ).toBeNull();
  });
});

describe('isSafeExternalUrl', () => {
  it('allows https and http URLs and blocks javascript/data schemes', () => {
    expect(isSafeExternalUrl('https://tsbie.cgg.gov.in/')).toBe(true);
    expect(isSafeExternalUrl('http://example.com')).toBe(true);
    expect(isSafeExternalUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeExternalUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeExternalUrl('not-a-url')).toBe(false);
  });
});
