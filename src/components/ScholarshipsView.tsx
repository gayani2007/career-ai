import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertCircle, ExternalLink, Loader2, Search, ShieldCheck } from 'lucide-react';
import type { ScholarshipItem } from '../data/verifiedData';
import { filterScholarships } from '../utils/filters';

const PROVIDER_TYPES = ['All', 'Government (Telangana)', 'Government (National)', 'Private / Foundation'] as const;

export function ScholarshipsView() {
  const [scholarships, setScholarships] = useState<ScholarshipItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [providerFilter, setProviderFilter] = useState<(typeof PROVIDER_TYPES)[number]>('All');
  const [query, setQuery] = useState<string>('');

  const loadScholarships = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/scholarships');
      if (!res.ok) throw new Error('Failed to load scholarships.');
      const data = await res.json();
      setScholarships(Array.isArray(data?.items) ? data.items : []);
    } catch {
      setError('Unable to load verified scholarship listings right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadScholarships();
  }, [loadScholarships]);

  const filtered = useMemo(() => {
    return filterScholarships(scholarships, { providerType: providerFilter, q: query });
  }, [scholarships, providerFilter, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-slate-200 pb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
          <ShieldCheck className="h-4 w-4" />
          Verified Government &amp; Foundation Scholarships · Official Application Links
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
          Scholarship &amp; Financial Aid Finder
        </h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          Financial constraints should not limit your education after Class 10. Review Telangana ePASS, National
          Scholarship Portal (NSP) schemes, AICTE scholarships, and foundation grants with direct official links.
        </p>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <label htmlFor="scholarshipSearch" className="sr-only">
              Search scholarships
            </label>
            <input
              id="scholarshipSearch"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ePASS, AICTE, NMMS, Diploma..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {PROVIDER_TYPES.map((type) => {
              const active = providerFilter === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setProviderFilter(type)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'border-blue-700 bg-blue-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-600">
          <Loader2 className="h-5 w-5 animate-spin text-blue-700" />
          <span>Loading verified scholarships...</span>
        </div>
      ) : error ? (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-900"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => void loadScholarships()}
            className="rounded-lg border border-red-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-red-900 hover:bg-red-100 cursor-pointer"
          >
            Retry
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-base font-semibold text-slate-900">No scholarships match your search</p>
          <button
            type="button"
            onClick={() => {
              setProviderFilter('All');
              setQuery('');
            }}
            className="mt-4 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Show All Scholarships
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div>
                <p className="text-xs font-medium text-blue-700">
                  {item.providerType} · {item.provider}
                </p>
                <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">{item.name}</h2>

                <p className="mt-2 text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Applicable Level: </span>
                  {item.targetLevel}
                </p>

                <div className="mt-4">
                  <h3 className="text-xs font-semibold text-slate-900">Eligibility Criteria</h3>
                  <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-slate-600">
                    {item.eligibilitySummary.map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 rounded-xl bg-blue-50/50 p-3.5 text-xs leading-relaxed text-slate-800">
                  <span className="font-semibold text-blue-900">Financial Benefit: </span>
                  {item.benefitNote}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">Cycle: </span>
                  {item.applicationCycle}
                </p>
                <a
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
                >
                  Apply / Check Official Portal
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
