import { useState } from 'react';
import { ArrowRight, BookOpen, Compass, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';
import type { ActiveView } from '../types';

interface HomeViewProps {
  onNavigate: (view: ActiveView) => void;
}

function ImageWithFallback({
  src,
  alt,
  fallbackTitle,
  className,
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-violet-50 p-6 text-center ${className ?? ''}`}
      >
        <GraduationCap className="h-10 w-10 text-blue-700/70 mb-2" />
        <p className="font-display text-sm font-semibold text-slate-700">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Split */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-blue-700 mb-3">
                For Class 10 Students Across Telangana &amp; India
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-900 mb-5"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)', lineHeight: 1.12, textWrap: 'balance' }}
              >
                Choose your next step after 10th with clarity.
              </h1>
              <p className="text-base leading-relaxed text-slate-600 max-w-xl mb-8">
                Compare Intermediate streams, Polytechnic diplomas, ITI trades, verified colleges, and government
                scholarships side by side—or take an AI-guided reflection test tailored to your subjects and goals.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('assessment')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  Take Career Test
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('careers')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-violet-300 hover:bg-violet-50/70 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  Explore Careers
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src="/src/assets/images/hero_careerpath_students_1796374216774.jpg"
                  alt="Indian 10th standard students collaborating with notebooks and textbooks in a sunlit modern library"
                  fallbackTitle="Indian Students Planning Post-10th Pathways"
                  className="h-full w-full object-cover aspect-video lg:aspect-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-column verified summary strip */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">8</p>
            <p className="mt-1 text-sm text-slate-600">Post-10th Pathways (Intermediate, Diploma &amp; ITI)</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">8</p>
            <p className="mt-1 text-sm text-slate-600">Major Career Domains &amp; Entrance Guides</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">16</p>
            <p className="mt-1 text-sm text-slate-600">Verified Telangana &amp; National Institutions</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">8</p>
            <p className="mt-1 text-sm text-slate-600">Government &amp; Foundation Scholarships</p>
          </div>
        </div>
      </section>

      {/* 01. Explore Post-10th Tracks (Asymmetric Bento Layout) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              01. Start with your post-10th pathway
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600">
              Every stream after Class 10 opens specific doors. Compare academic Intermediate boards alongside
              hands-on Polytechnic and ITI options.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('pathways')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Compare all 8 pathways
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Card 1: Large span */}
          <button
            type="button"
            onClick={() => onNavigate('pathways')}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition-colors duration-150 hover:border-blue-300 md:col-span-7 cursor-pointer"
          >
            <div className="h-56 w-full overflow-hidden bg-slate-100">
              <ImageWithFallback
                src="/src/assets/images/pathway_engineering_lab_1796374217486.jpg"
                alt="Polytechnic and engineering students testing a microcontroller circuit in a lab"
                fallbackTitle="MPC & Polytechnic Engineering Lab"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  MPC (2 Years) · Polytechnic Diploma (3 Years) · ITI (1–2 Years)
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                  Engineering, Technology &amp; Applied Trades
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Compare TSBIE/CBSE MPC with TS POLYCET 3-year diplomas and NCVT ITI craftsmanship courses—including
                  lateral entry into B.Tech via TG ECET.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                Inspect engineering &amp; diploma routes
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </button>

          {/* Card 2: Medium span */}
          <button
            type="button"
            onClick={() => onNavigate('pathways')}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition-colors duration-150 hover:border-blue-300 md:col-span-5 cursor-pointer"
          >
            <div className="h-56 w-full overflow-hidden bg-slate-100">
              <ImageWithFallback
                src="/src/assets/images/pathway_medical_science_1796374217613.jpg"
                alt="Indian biology students examining specimens with a microscope"
                fallbackTitle="BiPC & Healthcare Sciences"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  BiPC (2 Years) · NEET-UG · TG EAPCET (AM)
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                  Medicine, Pharmacy &amp; Agriculture
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  BiPC prepares students for MBBS/BDS via KNRUHS as well as B.Pharm, Nursing, Biotechnology, and
                  PJTSAU Agriculture degrees.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                View BiPC &amp; allied health options
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </button>

          {/* Card 3: Design & Architecture */}
          <button
            type="button"
            onClick={() => onNavigate('careers')}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition-colors duration-150 hover:border-blue-300 md:col-span-5 cursor-pointer"
          >
            <div className="h-48 w-full overflow-hidden bg-slate-100">
              <ImageWithFallback
                src="/src/assets/images/pathway_design_creative_1796374217612.jpg"
                alt="Design workstation with architectural sketches and digital stylus tablet"
                fallbackTitle="Design & Creative Careers"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-xs font-medium text-slate-500">UCEED · NID DAT · NATA</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                  Design, Architecture &amp; Digital Media
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Discover UI/UX, Product Design, and Architecture paths—including IIT Hyderabad B.Des.
                </p>
              </div>
            </div>
          </button>

          {/* Card 4: Commerce, Law, Govt & Scholarships */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-violet-50/50 p-6 md:col-span-7">
            <div>
              <p className="text-xs font-medium text-violet-800">
                MEC · CEC · HEC · Telangana ePASS &amp; NSP
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                Commerce, Law, Civil Services &amp; Financial Aid
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Interested in Chartered Accountancy, CLAT/NALSAR Law, or TGPSC/UPSC public administration? Pair the
                right stream with state and central fee reimbursement or merit scholarships.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => onNavigate('careers')}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-slate-800 hover:border-blue-300 cursor-pointer"
              >
                <span>Commerce &amp; Law</span>
                <Compass className="h-4 w-4 text-blue-700 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('colleges')}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-slate-800 hover:border-blue-300 cursor-pointer"
              >
                <span>College Explorer</span>
                <BookOpen className="h-4 w-4 text-blue-700 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('scholarships')}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-slate-800 hover:border-blue-300 cursor-pointer"
              >
                <span>Scholarships</span>
                <GraduationCap className="h-4 w-4 text-blue-700 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Verified Facts vs AI Recommendations */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
              02. How CareerPath separates verified facts from AI suggestions
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Your future deserves honest information. We keep official educational rules strictly separate from
              personalized AI guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-blue-200/80 bg-blue-50/40 p-5">
              <div className="flex items-center gap-2 text-blue-800 font-semibold text-sm">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Verified Official Records</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Pathway subjects, entrance exams, Telangana and national institutions, and scholarship schemes link
                directly to official portals including TSBIE, SBTET, TGCHE, NTA, KNRUHS, Telangana ePASS, and NSP. We
                never invent static fee numbers or unofficial cutoff dates.
              </p>
            </div>

            <div className="rounded-xl border border-violet-200/80 bg-violet-50/60 p-5">
              <div className="flex items-center gap-2 text-violet-800 font-semibold text-sm">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>AI-Generated Guidance (Gemini)</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Our AI Career Assessment and AI Career Guide analyze your interests, strengths, and budget priorities to
                suggest options in plain English. A short quiz or chat is only a starting reflection—it never decides
                your future for you.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <p className="text-sm text-slate-600">
              Not sure whether Intermediate, Polytechnic, or ITI fits you best?
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('assessment')}
                className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 cursor-pointer"
              >
                Start AI Career Assessment
              </button>
              <button
                type="button"
                onClick={() => onNavigate('chat')}
                className="rounded-lg border border-violet-300 bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-800 hover:bg-violet-100 cursor-pointer"
              >
                Ask AI Career Guide
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
