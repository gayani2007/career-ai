import type { CareerItem, CollegeItem, ScholarshipItem } from '../data/verifiedData';
import type { AssessmentResult } from '../types';

export interface CareerFilterOptions {
  domain?: string;
  q?: string;
}

export interface CollegeFilterOptions {
  state?: string;
  district?: string;
  course?: string;
  q?: string;
}

export interface ScholarshipFilterOptions {
  providerType?: string;
  q?: string;
}

export function filterCareers(careers: CareerItem[], options: CareerFilterOptions): CareerItem[] {
  const domain = (options.domain ?? '').trim();
  const q = (options.q ?? '').trim().toLowerCase();

  return careers.filter((item) => {
    const matchesDomain = !domain || domain === 'All' || item.domain === domain;
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.overview.toLowerCase().includes(q) ||
      item.post10thRoute.toLowerCase().includes(q) ||
      item.careerOpportunities.some((c) => c.toLowerCase().includes(q)) ||
      item.entranceExams.some((e) => e.name.toLowerCase().includes(q));
    return matchesDomain && matchesQuery;
  });
}

export function filterColleges(colleges: CollegeItem[], options: CollegeFilterOptions): CollegeItem[] {
  const state = (options.state ?? '').trim();
  const district = (options.district ?? '').trim();
  const course = (options.course ?? '').trim();
  const q = (options.q ?? '').trim().toLowerCase();

  return colleges.filter((c) => {
    const matchesState = !state || state === 'All' || c.state === state;
    const matchesDistrict = !district || district === 'All' || c.district === district;
    const matchesCourse = !course || course === 'All' || c.streamTags.includes(course);
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.district.toLowerCase().includes(q) ||
      c.courses.some((courseName) => courseName.toLowerCase().includes(q)) ||
      c.admissionExam.toLowerCase().includes(q);
    return matchesState && matchesDistrict && matchesCourse && matchesQuery;
  });
}

export function filterScholarships(
  scholarships: ScholarshipItem[],
  options: ScholarshipFilterOptions
): ScholarshipItem[] {
  const providerType = (options.providerType ?? '').trim();
  const q = (options.q ?? '').trim().toLowerCase();

  return scholarships.filter((s) => {
    const matchesType = !providerType || providerType === 'All' || s.providerType === providerType;
    const matchesQuery =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.provider.toLowerCase().includes(q) ||
      s.targetLevel.toLowerCase().includes(q) ||
      s.benefitNote.toLowerCase().includes(q);
    return matchesType && matchesQuery;
  });
}

function sanitizeStringArray(value: unknown, maxItems = 10, maxLen = 200): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const cleaned: string[] = [];
  for (const item of value) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim().slice(0, maxLen);
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    cleaned.push(trimmed);
    if (cleaned.length >= maxItems) break;
  }
  return cleaned;
}

export interface ValidatedAssessmentInput {
  interests: string[];
  favoriteSubjects: string[];
  strengths: string[];
  workingStyle: string;
  financialContext: string;
  locationFocus: string;
  studentGoalNote: string;
}

export function validateAssessmentInput(
  body: unknown
): { ok: true; data: ValidatedAssessmentInput } | { ok: false; error: string } {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return {
      ok: false,
      error: 'Invalid request body. Expected a JSON object with assessment responses.',
    };
  }

  const record = body as Record<string, unknown>;
  const interests = sanitizeStringArray(record.interests);
  const favoriteSubjects = sanitizeStringArray(record.favoriteSubjects);
  const strengths = sanitizeStringArray(record.strengths);
  const workingStyle = typeof record.workingStyle === 'string' ? record.workingStyle.trim().slice(0, 200) : '';
  const financialContext =
    typeof record.financialContext === 'string' ? record.financialContext.trim().slice(0, 250) : '';
  const locationFocus =
    typeof record.locationFocus === 'string' && record.locationFocus.trim()
      ? record.locationFocus.trim().slice(0, 120)
      : 'Telangana / India';
  const studentGoalNote =
    typeof record.studentGoalNote === 'string' ? record.studentGoalNote.trim().slice(0, 500) : '';

  if (interests.length === 0 || favoriteSubjects.length === 0 || strengths.length === 0 || !workingStyle) {
    return {
      ok: false,
      error: 'Please select at least one interest, favourite subject, academic strength, and working style.',
    };
  }

  return {
    ok: true,
    data: {
      interests,
      favoriteSubjects,
      strengths,
      workingStyle,
      financialContext,
      locationFocus,
      studentGoalNote,
    },
  };
}

export interface SanitizedChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export function validateChatInput(
  body: unknown
): { ok: true; messages: SanitizedChatMessage[] } | { ok: false; error: string } {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return {
      ok: false,
      error: 'Invalid request body. Expected a JSON object with messages.',
    };
  }

  const record = body as Record<string, unknown>;
  const rawMessages = Array.isArray(record.messages) ? record.messages : [];

  const sanitized: SanitizedChatMessage[] = [];
  for (const m of rawMessages) {
    if (typeof m !== 'object' || m === null || Array.isArray(m)) continue;
    const item = m as Record<string, unknown>;
    if (item.role !== 'user' && item.role !== 'assistant') continue;
    if (typeof item.text !== 'string') continue;
    const trimmed = item.text.trim().slice(0, 1200);
    if (!trimmed) continue;
    sanitized.push({ role: item.role, text: trimmed });
  }

  const recent = sanitized.slice(-12);
  if (recent.length === 0 || recent[recent.length - 1].role !== 'user') {
    return {
      ok: false,
      error: 'Please enter a question for the AI Career Guide.',
    };
  }

  return { ok: true, messages: recent };
}

export function validateAssessmentResponseShape(parsed: unknown): AssessmentResult | null {
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return null;
  }
  const obj = parsed as Record<string, unknown>;
  if (typeof obj.reflectionSummary !== 'string' || !obj.reflectionSummary.trim()) return null;
  if (typeof obj.disclaimer !== 'string' || !obj.disclaimer.trim()) return null;
  if (!Array.isArray(obj.recommendedPathways) || !Array.isArray(obj.careerSuggestions)) return null;

  const recommendedPathways = obj.recommendedPathways.filter(
    (p): p is AssessmentResult['recommendedPathways'][number] =>
      typeof p === 'object' &&
      p !== null &&
      typeof (p as Record<string, unknown>).pathwayCode === 'string' &&
      typeof (p as Record<string, unknown>).pathwayTitle === 'string' &&
      typeof (p as Record<string, unknown>).whyItFits === 'string' &&
      typeof (p as Record<string, unknown>).keySubjectsAndExams === 'string'
  );

  const careerSuggestions = obj.careerSuggestions.filter(
    (c): c is AssessmentResult['careerSuggestions'][number] =>
      typeof c === 'object' &&
      c !== null &&
      typeof (c as Record<string, unknown>).careerTitle === 'string' &&
      typeof (c as Record<string, unknown>).explanation === 'string' &&
      typeof (c as Record<string, unknown>).nextStepsAfter10th === 'string'
  );

  const practicalQuestionsToExplore = Array.isArray(obj.practicalQuestionsToExplore)
    ? obj.practicalQuestionsToExplore.filter((q): q is string => typeof q === 'string' && q.trim().length > 0)
    : [];

  if (recommendedPathways.length === 0 || careerSuggestions.length === 0) {
    return null;
  }

  return {
    reflectionSummary: obj.reflectionSummary.trim(),
    disclaimer: obj.disclaimer.trim(),
    recommendedPathways,
    careerSuggestions,
    practicalQuestionsToExplore,
  };
}

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
