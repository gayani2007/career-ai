import { useState } from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { VERIFIED_PATHWAYS, type PathwayItem } from '../data/verifiedData';

const CATEGORIES = ['All Pathways', 'Intermediate (10+2)', 'Diploma', 'ITI & Vocational'] as const;

export function PathwaysView() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All Pathways');
  const [selectedId, setSelectedId] = useState<string>(VERIFIED_PATHWAYS[0].id);

  const filtered = VERIFIED_PATHWAYS.filter(
    (p) => selectedCategory === 'All Pathways' || p.category === selectedCategory
  );

  const activePathway: PathwayItem =
    filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? VERIFIED_PATHWAYS[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <ShieldCheck className="h-4 w-4" />
            Verified Post-10th Education Reference · TSBIE, SBTET &amp; National Boards
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
            Education Pathways After 10th Standard
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600">
            Compare Intermediate groups (MPC, BiPC, MEC, CEC, HEC), 3-year Polytechnic Diplomas, ITI trades, and
            Job-Oriented Vocational Intermediate courses.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  const firstMatch = VERIFIED_PATHWAYS.find(
                    (p) => category === 'All Pathways' || p.category === category
                  );
                  if (firstMatch) setSelectedId(firstMatch.id);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master-Detail Interactive Explorer */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left List */}
        <div className="space-y-3 lg:col-span-5">
          {filtered.map((pathway) => {
            const isSelected = activePathway.id === pathway.id;
            return (
              <button
                key={pathway.id}
                type="button"
                onClick={() => setSelectedId(pathway.id)}
                className={`w-full rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <p className="text-xs font-medium text-slate-500">
                  {pathway.category} · <span className="font-mono tabular-nums">{pathway.duration}</span>
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    {pathway.code} — {pathway.name.replace(/^Intermediate — /, '')}
                  </h2>
                </div>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{pathway.idealFor}</p>
              </button>
            );
          })}
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <p className="text-xs font-medium text-blue-700">
                  {activePathway.category} · {activePathway.duration} · {activePathway.boardOrAuthority}
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
                  {activePathway.code}: {activePathway.name}
                </h2>
              </div>
              <a
                href={activePathway.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:border-blue-300 hover:bg-blue-50 whitespace-nowrap shrink-0"
              >
                {activePathway.officialSourceLabel}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-6 space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  <h3 className="text-xs font-semibold text-slate-500">Eligibility</h3>
                  <p className="mt-1.5 text-sm text-slate-800 leading-relaxed">{activePathway.eligibility}</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <h3 className="text-xs font-semibold text-slate-500">Admission Route</h3>
                  <p className="mt-1.5 text-sm text-slate-800 leading-relaxed">{activePathway.admissionMode}</p>
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900">Core Subjects Covered</h3>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activePathway.coreSubjects.map((subj) => (
                    <li
                      key={subj}
                      className="rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-700"
                    >
                      {subj}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  Further Study &amp; Career Doors Opened
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {activePathway.furtherStudy.map((next) => (
                    <li key={next} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>{next}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-violet-200 bg-violet-50/50 p-4">
                <h3 className="text-xs font-semibold text-violet-900">Telangana Student Context</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">{activePathway.telanganaNote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Side-by-Side Comparison Table */}
      <div className="mt-12 rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            At-a-Glance Pathway Comparison
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-6 py-3.5">Pathway</th>
                <th className="px-6 py-3.5">Duration</th>
                <th className="px-6 py-3.5">Entry Mode</th>
                <th className="px-6 py-3.5">Primary Next Step</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {VERIFIED_PATHWAYS.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-3.5 font-medium text-slate-900 whitespace-nowrap">{p.code}</td>
                  <td className="px-6 py-3.5 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                    {p.duration}
                  </td>
                  <td className="px-6 py-3.5 text-slate-600">{p.admissionMode.split('.')[0]}</td>
                  <td className="px-6 py-3.5 text-slate-700">{p.furtherStudy[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
