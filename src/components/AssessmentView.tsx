import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, Loader2, RotateCcw, Sparkles } from 'lucide-react';
import type { ActiveView, AssessmentRequestPayload, AssessmentResult } from '../types';

interface AssessmentViewProps {
  onNavigate: (view: ActiveView) => void;
  onAskChatbot: (prefillPrompt: string) => void;
}

const INTEREST_OPTIONS = [
  'Building apps, circuits, or solving tech puzzles',
  'Biology, human health, medicine, or farming',
  'Business, money, accounting, or economics',
  'Law, debating, society, or public service',
  'Drawing, visual design, architecture, or media',
  'Fixing machines, wiring, vehicles, or hands-on tools',
];

const SUBJECT_OPTIONS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Social Studies / Civics',
  'Languages / English',
  'Computers / IT',
  'Art & Drawing',
];

const STRENGTH_OPTIONS = [
  'Logical & analytical problem solving',
  'Careful observation & patience',
  'Clear writing, reading & speaking',
  'Numerical accuracy & planning',
  'Creative sketching & visual thinking',
  'Practical hands-on repair & building',
];

const WORKING_STYLES = [
  'Desk-based analytical or software work',
  'Hospital, clinic, or laboratory research work',
  'Workshop, field, or practical site work',
  'Working with people, courts, classrooms, or teams',
  'Creative studio or design collaboration',
];

const FINANCIAL_CONTEXTS = [
  'Prefer low-fee Government colleges or scholarships (e.g. Govt Polytechnic, Govt Junior College, ePASS)',
  'Looking for early job readiness within 1–3 years (Diploma / ITI / Vocational)',
  'Open to 4–5+ years of higher education if the path fits well',
  'Balanced — open to both state universities and merit scholarships',
];

export function AssessmentView({ onNavigate, onAskChatbot }: AssessmentViewProps) {
  const [interests, setInterests] = useState<string[]>([]);
  const [favoriteSubjects, setFavoriteSubjects] = useState<string[]>([]);
  const [strengths, setStrengths] = useState<string[]>([]);
  const [workingStyle, setWorkingStyle] = useState<string>('');
  const [financialContext, setFinancialContext] = useState<string>(FINANCIAL_CONTEXTS[3]);
  const [locationFocus, setLocationFocus] = useState<string>('Telangana');
  const [studentGoalNote, setStudentGoalNote] = useState<string>('');

  const [validationError, setValidationError] = useState<string | null>(null);
  const [limitNotice, setLimitNotice] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const toggleMulti = (value: string, list: string[], setter: (next: string[]) => void, max = 3) => {
    setValidationError(null);
    setLimitNotice(null);
    if (list.includes(value)) {
      setter(list.filter((item) => item !== value));
    } else if (list.length < max) {
      setter([...list, value]);
    } else {
      setLimitNotice(`You can choose up to ${max} options per section. Click a selected item to change it.`);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setApiError(null);

    if (interests.length === 0) {
      setValidationError('Please select at least 1 interest area in Step 1.');
      return;
    }
    if (favoriteSubjects.length === 0) {
      setValidationError('Please choose at least 1 favourite 10th-standard subject in Step 2.');
      return;
    }
    if (strengths.length === 0) {
      setValidationError('Please pick at least 1 personal strength in Step 3.');
      return;
    }
    if (!workingStyle) {
      setValidationError('Please select your preferred working style in Step 4.');
      return;
    }

    const payload: AssessmentRequestPayload = {
      interests,
      favoriteSubjects,
      strengths,
      workingStyle,
      financialContext,
      locationFocus,
      studentGoalNote,
    };

    setLoading(true);
    try {
      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setApiError(data.error || 'Could not generate AI assessment. Please try again.');
        return;
      }
      setResult(data.result as AssessmentResult);
    } catch {
      setApiError('Network error while contacting the CareerPath server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setApiError(null);
    setValidationError(null);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 border-b border-slate-200 pb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700">
          <Sparkles className="h-4 w-4" />
          AI-Assisted Career Reflection · Personalized Suggestions
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
          Post-10th Career Reflection Test
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Answer 5 quick questions about what you enjoy, your favourite Class 10 subjects, and your practical
          priorities. Remember: a short questionnaire helps you explore options—it never locks in or definitively
          determines your future.
        </p>
      </div>

      {/* Results View */}
      {result ? (
        <div className="space-y-8">
          <div className="rounded-2xl border border-violet-200 bg-violet-50/60 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-semibold text-violet-800">
                AI-Generated Career Reflection · Not a Definitive Verdict
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retake Reflection
              </button>
            </div>
            <p className="mt-3 text-base leading-relaxed text-slate-800">{result.reflectionSummary}</p>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 border-t border-violet-200/70 pt-3">
              Important Note: {result.disclaimer}
            </p>
          </div>

          {/* Recommended Pathways */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Suggested Post-10th Education Pathways
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('pathways')}
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
              >
                Verify Official Rules in Pathways
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {(result.recommendedPathways ?? []).map((item, idx) => (
                <div
                  key={`${item.pathwayCode}-${idx}`}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <p className="font-mono text-xs font-semibold text-blue-700">{item.pathwayCode}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-slate-900">
                    {item.pathwayTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.whyItFits}</p>
                  <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-700">
                    <span className="font-semibold text-slate-900">Subjects &amp; Exams:</span>{' '}
                    {item.keySubjectsAndExams}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Suggested Career Areas */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Career Areas Worth Exploring
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('careers')}
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
              >
                Open Career Explorer
              </button>
            </div>
            <div className="space-y-3">
              {(result.careerSuggestions ?? []).map((career, idx) => (
                <div
                  key={`${career.careerTitle}-${idx}`}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="font-display text-base font-semibold text-slate-900">{career.careerTitle}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{career.explanation}</p>
                  <p className="mt-2 text-xs text-slate-700">
                    <span className="font-semibold text-slate-900">Next Step After 10th:</span>{' '}
                    {career.nextStepsAfter10th}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Next Questions to Discuss */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Questions to Discuss Next
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Click any question below to continue exploring with our AI Career Guide, or discuss them with your
              teachers and parents.
            </p>
            <div className="mt-4 space-y-2.5">
              {(result.practicalQuestionsToExplore ?? []).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => onAskChatbot(q)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-medium text-slate-800 transition-colors hover:border-violet-300 hover:bg-violet-50/70 cursor-pointer"
                >
                  <span>{q}</span>
                  <ArrowRight className="h-4 w-4 text-violet-700 shrink-0" />
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : (
        /* Interactive Questionnaire Form */
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Q1: Interests */}
          <fieldset className="rounded-2xl border border-slate-200 bg-white p-6">
            <legend className="font-display text-base font-semibold text-slate-900">
              1. Which activities interest you most? <span className="text-xs font-normal text-slate-500">(Select up to 3)</span>
            </legend>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {INTEREST_OPTIONS.map((option) => {
                const selected = interests.includes(option);
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => toggleMulti(option, interests, setInterests, 3)}
                    className={`min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                      selected
                        ? 'border-blue-600 bg-blue-50 font-medium text-blue-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Q2: Favourite Subjects */}
          <fieldset className="rounded-2xl border border-slate-200 bg-white p-6">
            <legend className="font-display text-base font-semibold text-slate-900">
              2. Which Class 10 subjects do you enjoy or score comfortably in?{' '}
              <span className="text-xs font-normal text-slate-500">(Select up to 3)</span>
            </legend>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SUBJECT_OPTIONS.map((subject) => {
                const selected = favoriteSubjects.includes(subject);
                return (
                  <button
                    key={subject}
                    type="button"
                    onClick={() => toggleMulti(subject, favoriteSubjects, setFavoriteSubjects, 3)}
                    className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-center text-sm transition-colors cursor-pointer ${
                      selected
                        ? 'border-blue-600 bg-blue-50 font-medium text-blue-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {subject}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Q3: Strengths */}
          <fieldset className="rounded-2xl border border-slate-200 bg-white p-6">
            <legend className="font-display text-base font-semibold text-slate-900">
              3. What are your strongest skills right now?{' '}
              <span className="text-xs font-normal text-slate-500">(Select up to 3)</span>
            </legend>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {STRENGTH_OPTIONS.map((strength) => {
                const selected = strengths.includes(strength);
                return (
                  <button
                    key={strength}
                    type="button"
                    onClick={() => toggleMulti(strength, strengths, setStrengths, 3)}
                    className={`min-h-[44px] rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                      selected
                        ? 'border-blue-600 bg-blue-50 font-medium text-blue-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {strength}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Q4: Working Style */}
          <fieldset className="rounded-2xl border border-slate-200 bg-white p-6">
            <legend className="font-display text-base font-semibold text-slate-900">
              4. Which everyday work environment sounds most appealing?
            </legend>
            <div className="mt-4 grid grid-cols-1 gap-2.5">
              {WORKING_STYLES.map((style) => {
                const selected = workingStyle === style;
                return (
                  <button
                    key={style}
                    type="button"
                    onClick={() => {
                      setValidationError(null);
                      setWorkingStyle(style);
                    }}
                    className={`min-h-[44px] rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                      selected
                        ? 'border-blue-600 bg-blue-50 font-medium text-blue-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {style}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Q5: Financial & Regional Context */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div>
              <label htmlFor="financialContext" className="block font-display text-base font-semibold text-slate-900">
                5. Study duration &amp; financial preference
              </label>
              <select
                id="financialContext"
                value={financialContext}
                onChange={(e) => setFinancialContext(e.target.value)}
                className="mt-2.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
              >
                {FINANCIAL_CONTEXTS.map((fc) => (
                  <option key={fc} value={fc}>
                    {fc}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="locationFocus" className="block text-sm font-semibold text-slate-800">
                  State / Board Focus
                </label>
                <select
                  id="locationFocus"
                  value={locationFocus}
                  onChange={(e) => setLocationFocus(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
                >
                  <option value="Telangana (TSBIE / SSC)">Telangana (TSBIE / SSC)</option>
                  <option value="Andhra Pradesh / South India">Andhra Pradesh / South India</option>
                  <option value="CBSE / ICSE — All India">CBSE / ICSE — All India</option>
                </select>
              </div>
              <div>
                <label htmlFor="studentGoalNote" className="block text-sm font-semibold text-slate-800">
                  Anything specific on your mind? (Optional)
                </label>
                <input
                  id="studentGoalNote"
                  type="text"
                  maxLength={300}
                  value={studentGoalNote}
                  onChange={(e) => setStudentGoalNote(e.target.value)}
                  placeholder="e.g., Curious about software or government jobs"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {limitNotice && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50 p-3.5 text-xs text-blue-900"
            >
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <span>{limitNotice}</span>
            </div>
          )}

          {validationError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
            >
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {apiError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
            >
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <span>{apiError}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              AI suggestions are generated via Gemini to support your research—not to decide your future.
            </p>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating Suggestions...
                </>
              ) : (
                <>
                  Generate AI Career Suggestions
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
