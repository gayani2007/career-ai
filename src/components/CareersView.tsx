import { useMemo, useState } from 'react';
import { ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { VERIFIED_CAREERS, type CareerItem } from '../data/verifiedData';

const DOMAINS: ('All' | CareerItem['domain'])[] = [
  'All',
  'Engineering & Technology',
  'Medicine & Allied Health',
  'Commerce & Finance',
  'Law & Public Policy',
  'Design & Creative Arts',
  'Government & Civil Services',
  'Agriculture & Life Sciences',
  'Skilled Trades & Industry',
];

export function CareersView() {
  const [selectedDomain, setSelectedDomain] = useState<'All' | CareerItem['domain']>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VERIFIED_CAREERS.filter((career) => {
      const domainOk = selectedDomain === 'All' || career.domain === selectedDomain;
      const queryOk =
        !q ||
        career.title.toLowerCase().includes(q) ||
        career.overview.toLowerCase().includes(q) ||
        career.post10thRoute.toLowerCase().includes(q) ||
        career.careerOpportunities.some((role) => role.toLowerCase().includes(q)) ||
        career.entranceExams.some((ex) => ex.name.toLowerCase().includes(q));
      return domainOk && queryOk;
    });
  }, [selectedDomain, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-slate-200 pb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
          <ShieldCheck className="h-4 w-4" />
          Verified Qualifications, Entrance Exams &amp; Career Roles
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
          Career Exploration
        </h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          Explore major career paths available after 10th standard across technology, healthcare, commerce, law,
          design, government service, agriculture, and industry.
        </p>

        {/* Search & Domain Filter */}
        <div className="mt-6 flex flex-col gap-4">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <label htmlFor="careerSearch" className="sr-only">
              Search careers or entrance exams
            </label>
            <input
              id="careerSearch"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search careers, exams (e.g. NEET, CLAT, EAPCET)..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DOMAINS.map((domain) => {
              const active = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'border-blue-700 bg-blue-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {domain}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-base font-semibold text-slate-900">No matching career fields found</p>
          <p className="mt-1 text-sm text-slate-600">Try clearing your search keyword or selecting "All".</p>
          <button
            type="button"
            onClick={() => {
              setSelectedDomain('All');
              setQuery('');
            }}
            className="mt-4 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filtered.map((career) => (
            <article
              key={career.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div>
                <p className="text-xs font-medium text-blue-700">
                  {career.domain} · Post-10th Route
                </p>
                <h2 className="mt-1.5 font-display text-xl font-bold text-slate-900">{career.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{career.overview}</p>

                <div className="mt-4 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-800">
                  <span className="font-semibold text-slate-900">Pathway Sequence: </span>
                  {career.post10thRoute}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold text-slate-900">Required Qualifications</h3>
                    <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-600">
                      {career.qualifications.map((q) => (
                        <li key={q}>• {q}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-900">Core Skills to Build</h3>
                    <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-600">
                      {career.coreSkills.map((s) => (
                        <li key={s}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-xs font-semibold text-slate-900">Key Career Opportunities</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {career.careerOpportunities.join(' · ')}
                  </p>
                </div>

                <div className="mt-4 rounded-xl border border-violet-200/70 bg-violet-50/40 p-3 text-xs leading-relaxed text-slate-700">
                  <span className="font-semibold text-violet-900">Telangana Highlight: </span>
                  {career.telanganaContext}
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <h3 className="text-xs font-semibold text-slate-500">Official Entrance Exams</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {career.entranceExams.map((exam) => (
                    <a
                      key={exam.name}
                      href={exam.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800 hover:border-blue-300 hover:bg-blue-50"
                    >
                      <span>{exam.name}</span>
                      <ExternalLink className="h-3 w-3 text-blue-700 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
