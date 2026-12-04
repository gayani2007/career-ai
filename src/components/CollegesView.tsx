import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, ExternalLink, Loader2, Search, ShieldCheck } from 'lucide-react';
import type { CollegeItem } from '../data/verifiedData';

const COURSE_FILTERS = [
  'All',
  'Intermediate',
  'Polytechnic',
  'ITI',
  'Engineering',
  'Medicine',
  'Agriculture',
  'Law',
  'Design',
  'Commerce',
];

export function CollegesView() {
  const [allColleges, setAllColleges] = useState<CollegeItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [stateFilter, setStateFilter] = useState<string>('All');
  const [districtFilter, setDistrictFilter] = useState<string>('All');
  const [courseFilter, setCourseFilter] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  useEffect(() => {
    let active = true;
    const loadColleges = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/colleges');
        if (!res.ok) throw new Error('Failed to load college directory.');
        const data = await res.json();
        if (active) {
          setAllColleges(Array.isArray(data.items) ? data.items : []);
        }
      } catch {
        if (active) setError('Unable to load verified college records right now.');
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadColleges();
    return () => {
      active = false;
    };
  }, []);

  const states = useMemo(() => {
    const unique = Array.from(new Set(allColleges.map((c) => c.state)));
    return ['All', ...unique];
  }, [allColleges]);

  const districts = useMemo(() => {
    const scoped = allColleges.filter((c) => stateFilter === 'All' || c.state === stateFilter);
    const unique = Array.from(new Set(scoped.map((c) => c.district)));
    return ['All', ...unique];
  }, [allColleges, stateFilter]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allColleges.filter((c) => {
      const stateOk = stateFilter === 'All' || c.state === stateFilter;
      const districtOk = districtFilter === 'All' || c.district === districtFilter;
      const courseOk = courseFilter === 'All' || c.streamTags.includes(courseFilter);
      const qOk =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.district.toLowerCase().includes(q) ||
        c.admissionExam.toLowerCase().includes(q) ||
        c.courses.some((courseName) => courseName.toLowerCase().includes(q));
      return stateOk && districtOk && courseOk && qOk;
    });
  }, [allColleges, stateFilter, districtFilter, courseFilter, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-slate-200 pb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
          <ShieldCheck className="h-4 w-4" />
          Verified Institutions · State, District &amp; Official Admissions Reference
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
          College &amp; Polytechnic Explorer
        </h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          Search verified Telangana and national institutions from post-10th Junior Colleges, Polytechnics, and ITIs
          to undergraduate universities. Fee notes follow official government and institutional notifications.
        </p>

        {/* Filter Controls */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <label htmlFor="collegeSearch" className="sr-only">
              Search college name or course
            </label>
            <input
              id="collegeSearch"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search college, course, or exam..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="stateFilter" className="sr-only">
              Filter by State
            </label>
            <select
              id="stateFilter"
              value={stateFilter}
              onChange={(e) => {
                setStateFilter(e.target.value);
                setDistrictFilter('All');
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
            >
              {states.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All States' : s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="districtFilter" className="sr-only">
              Filter by District
            </label>
            <select
              id="districtFilter"
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
            >
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? 'All Districts' : d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="courseFilter" className="sr-only">
              Filter by Course or Stream
            </label>
            <select
              id="courseFilter"
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
            >
              {COURSE_FILTERS.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Courses / Streams' : c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-600">
          <Loader2 className="h-5 w-5 animate-spin text-blue-700" />
          <span>Loading verified college directory...</span>
        </div>
      ) : error ? (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-900"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-base font-semibold text-slate-900">
            No colleges match the selected filters
          </p>
          <p className="mt-1 text-sm text-slate-600">Try selecting "All Districts" or "All Courses / Streams".</p>
          <button
            type="button"
            onClick={() => {
              setStateFilter('All');
              setDistrictFilter('All');
              setCourseFilter('All');
              setQuery('');
            }}
            className="mt-4 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-xs font-medium text-slate-500 tabular-nums">
            Showing {filtered.length} verified {filtered.length === 1 ? 'institution' : 'institutions'}
          </p>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filtered.map((college) => (
              <article
                key={college.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {college.district}, {college.state} · {college.institutionType} · {college.level}
                  </p>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">{college.name}</h2>

                  <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-700">
                    <p>
                      <span className="font-semibold text-slate-900">Courses Offered: </span>
                      {college.courses.join(' · ')}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">Eligibility: </span>
                      {college.eligibility}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">Admission Mode: </span>
                      {college.admissionExam}
                    </p>
                    <p className="rounded-lg bg-slate-50 p-3 text-slate-700">
                      <span className="font-semibold text-slate-900">Official Fee Policy: </span>
                      {college.feeNote}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-500">Source: {college.verifiedSource}</span>
                  <a
                    href={college.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                  >
                    Official Portal
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
