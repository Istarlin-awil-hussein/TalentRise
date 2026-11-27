import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Globe,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AuthContext';
import { calculateJobMatch } from '../utils/matching';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Build a Skills-First Profile',
    description:
      'Document university degrees, technical tools, languages, and work history—even when formal transcripts are still undergoing evaluation.',
  },
  {
    step: '02',
    title: 'Map Credential & Legal Readiness',
    description:
      'Follow structured checklists for qualification recognition, bridging courses, host-country contracts, invoicing, and banking access.',
  },
  {
    step: '03',
    title: 'Connect with Mentors & AI Coaching',
    description:
      'Partner with industry mentors for portfolio critiques and use the AI Career Assistant to prepare tailored CVs and interview responses.',
  },
  {
    step: '04',
    title: 'Match with Opportunity Pathways',
    description:
      'Compare your verified skill set against transparent job requirements, track applications, and build lasting regional networks.',
  },
];

const SDG_ITEMS = [
  {
    number: 'SDG 4',
    title: 'Quality Education',
    detail: 'Guides displaced professionals toward bridging courses, credential recognition, and targeted digital upskilling.',
  },
  {
    number: 'SDG 8',
    title: 'Decent Work & Economic Growth',
    detail: 'Matches skilled professionals with meaningful employment, fair contracts, and financial onboarding readiness.',
  },
  {
    number: 'SDG 10',
    title: 'Reduced Inequalities',
    detail: 'Replaces opaque hiring barriers with transparent skills matching and dignified career visibility.',
  },
  {
    number: 'SDG 16',
    title: 'Peace, Justice & Strong Institutions',
    detail: 'Demystifies work authorization awareness, employment contracts, and compliant invoicing practices.',
  },
  {
    number: 'SDG 17',
    title: 'Partnerships for the Goals',
    detail: 'Connects employers, mentors, civic organizations, and learning providers around shared inclusion outcomes.',
  },
];

const ECOSYSTEM_PARTNERS = [
  { name: 'Civic Tech Employers', role: 'Skills-first hiring & structured onboarding (Illustrative)' },
  { name: 'Recognition Advisory Centers', role: 'Academic equivalency & bridging guidance (Illustrative)' },
  { name: 'Diaspora & Industry Mentors', role: '1-on-1 portfolio & interview coaching (Illustrative)' },
  { name: 'Municipal Integration Hubs', role: 'Local contract & banking literacy workshops (Illustrative)' },
];

export const HomePage: React.FC = () => {
  const { jobs, mentors, resources, user } = useApp();
  const featuredJobs = jobs.slice(0, 3);

  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-semibold tracking-wider uppercase text-teal-700">
                Unlocking Displaced Talent · Pathways for Skilled Refugees
              </p>
              <h1
                className="font-display font-extrabold tracking-tight text-[#0A192F] leading-[1.1]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', textWrap: 'balance' }}
              >
                Unlock Your Talent. Discover Your Opportunities.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Your education, skills and professional experience matter. TalentBridge helps
                displaced professionals showcase their abilities, connect with employers and build
                meaningful careers.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to={user ? '/dashboard' : '/register'}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <span>{user ? 'Go to Dashboard' : 'Create Your Profile'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/opportunities"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0A192F] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Opportunities
                </Link>
              </div>

              <p className="text-xs text-slate-500 pt-1">
                From Skills to Opportunities. From Potential to Progress.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src="/src/assets/images/hero_talentbridge_1795767789000.jpg"
                  alt="Diverse international professionals collaborating at a modern oak conference table"
                  fallbackTitle="TalentBridge Professional Collaboration"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width Demonstration Metrics Strip below Hero Split */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <span className="text-xs font-medium text-slate-500">
                Demonstration Platform Snapshot (Illustrative sample data loaded in active workspace)
              </span>
              <Link
                to="/about"
                className="text-xs font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap"
              >
                Read Hackathon Track Overview
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                <div className="font-mono text-2xl font-bold text-[#0A192F] tabular-nums">
                  {jobs.length}
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Demonstration Opportunities across 11 fields
                </div>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                <div className="font-mono text-2xl font-bold text-[#0A192F] tabular-nums">
                  {mentors.length}
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Active Demonstration Mentors across 6 regions
                </div>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                <div className="font-mono text-2xl font-bold text-[#0A192F] tabular-nums">
                  {resources.length}
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Original Career &amp; Credential Guides
                </div>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                <div className="font-mono text-2xl font-bold text-teal-700 tabular-nums">
                  5 SDGs
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Aligned with UN Goals 4, 8, 10, 16 &amp; 17
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How TalentBridge Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] tracking-tight">
            How TalentBridge Works
          </h2>
          <p className="text-slate-600 mt-2 text-base">
            A structured pathway designed around how displaced professionals actually re-enter
            qualified work—without requiring sensitive legal ID numbers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="bg-white p-6 rounded-xl border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-[#1D4ED8] tracking-wide">
                  {item.step}.
                </span>
                <h3 className="font-display text-lg font-semibold text-[#0A192F] mt-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Three Solution Tracks */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] tracking-tight">
                Our Three Solution Tracks
              </h2>
              <p className="text-slate-600 mt-2">
                Your Skills Deserve Recognition. Your Future Deserves Opportunity. Every module
                addresses a core structural barrier to employment.
              </p>
            </div>
            <Link
              to="/about"
              className="text-sm font-semibold text-[#1D4ED8] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Explore Track Architecture</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Track 1: Featured Wide Card */}
            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 min-h-[220px]">
                <ResilientImage
                  src="/src/assets/images/track_credentials_1795767790017.jpg"
                  alt="Advisor and skilled professional reviewing blueprints and academic transcripts"
                  fallbackTitle="Credential Recognition"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-teal-700 mb-2">
                    <Award className="w-4 h-4" aria-hidden="true" />
                    <span>Track 01 · Recognition &amp; Validation</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0A192F]">
                    Credential Recognition &amp; Skills Validation
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Record university degrees, professional certifications, and technical skills,
                    identify qualifications requiring host-country recognition, and track bridging
                    readiness step by step.
                  </p>
                </div>
                <div className="pt-5">
                  <Link
                    to="/skills-credentials"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Open Skills &amp; Credentials
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Track 2 */}
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-[#0F2544] text-white p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-teal-300 mb-2">
                  <Scale className="w-4 h-4" aria-hidden="true" />
                  <span>Track 02 · Work &amp; Financial Access</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Legal, Regulatory &amp; Financial Readiness
                </h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  Country-tailored educational guides on work authorization awareness, employment
                  contracts, compliant invoicing, banking access, and remote payroll setup.
                </p>
              </div>
              <div className="pt-5">
                <Link
                  to="/work-readiness"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 hover:text-white transition-colors"
                >
                  Open Work Readiness Checklists
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Track 3 */}
            <div className="lg:col-span-12 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#1D4ED8] mb-2">
                    <Users className="w-4 h-4" aria-hidden="true" />
                    <span>Track 03 · Networks &amp; Local Experience</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0A192F]">
                    Local Experience, Mentorship &amp; Professional Networks
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed max-w-2xl">
                    Bridge the local-experience gap through 1-on-1 mentorship requests, peer
                    networking circles, transparent skills-matched job listings, and an AI Career
                    Assistant that helps tailor CVs and interview strategies.
                  </p>
                </div>
                <div className="pt-5 flex flex-wrap items-center gap-5">
                  <Link
                    to="/mentorship"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Browse Mentors
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/ai-assistant"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline"
                  >
                    Try AI Career Assistant
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="md:col-span-4 min-h-[200px]">
                <ResilientImage
                  src="/src/assets/images/track_mentorship_1795767791075.jpg"
                  alt="Senior mentor and software engineer discussing career pathways in a modern coworking library"
                  fallbackTitle="Mentorship & Networks"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Demonstration Jobs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] tracking-tight">
              Featured Demonstration Opportunities
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Sample opportunities demonstrating transparent skill requirements and match scoring.
            </p>
          </div>
          <Link
            to="/opportunities"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap"
          >
            View all {jobs.length} listings
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredJobs.map((job) => {
            const match = user ? calculateJobMatch(user, job) : null;
            return (
              <article
                key={job.id}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                    <span>{job.field}</span>
                    <span className="font-mono">
                      {match ? `${match.percentage}% match` : 'Demo listing'}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0A192F] leading-snug">
                    {job.title}
                  </h3>
                  <p className="text-sm font-medium text-slate-700 mt-1">{job.organization}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {job.location} · {job.workMode} · {job.jobType}
                  </p>
                  <p className="text-sm text-slate-600 mt-3 line-clamp-3 leading-relaxed">
                    {job.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 tabular-nums">
                    Deadline: {job.deadline}
                  </span>
                  <Link
                    to="/opportunities"
                    className="text-sm font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Inspect role
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Integrated Pillar Preview: Credentials, Mentorship & Professional Development */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <ShieldCheck className="w-6 h-6 text-teal-700" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-[#0A192F]">
              Transparent Credential Guidance
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Clear separation between self-declared qualifications and external official
              assessments, paired with practical ENIC-NARIC, Anabin, and bridging checklists.
            </p>
            <Link
              to="/skills-credentials"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              Build credential profile
            </Link>
          </div>

          <div className="space-y-3">
            <Compass className="w-6 h-6 text-[#1D4ED8]" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-[#0A192F]">
              Targeted Career Mentorship
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Filter demonstration mentors across engineering, data, finance, healthcare, and
              humanitarian operations, then submit structured coaching requests.
            </p>
            <Link
              to="/mentorship"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              Explore mentor directory
            </Link>
          </div>

          <div className="space-y-3">
            <BookOpen className="w-6 h-6 text-teal-700" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-[#0A192F]">
              Professional Development Library
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Original learning guides covering ATS-ready CV translation, STAR interviews, remote
              async communication, invoicing, and 90-day career roadmaps.
            </p>
            <Link
              to="/resources"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              Browse learning resources
            </Link>
          </div>
        </div>
      </section>

      {/* SDG Impact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 uppercase tracking-wider mb-2">
            <Globe className="w-4 h-4" aria-hidden="true" />
            <span>Global Impact Framework</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] tracking-tight">
            Aligned with the UN Sustainable Development Goals
          </h2>
          <p className="text-slate-600 mt-2">
            Designed to advance inclusive workforce integration across five interconnected global
            priorities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SDG_ITEMS.map((sdg) => (
            <div
              key={sdg.number}
              className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-xs font-bold text-[#1D4ED8]">{sdg.number}</div>
                <h3 className="font-display text-base font-bold text-[#0A192F] mt-1">
                  {sdg.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{sdg.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Partners and Community */}
      <section className="bg-[#0F2544] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Built for Employers, Mentors &amp; Integration Partners
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                TalentBridge brings together displaced professionals, inclusive hiring teams,
                subject-matter mentors, and civic organizations in a transparent skills-first
                ecosystem.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/register"
                  className="px-5 py-3 text-sm font-semibold bg-teal-600 hover:bg-teal-500 text-white rounded-lg transition-colors"
                >
                  Join TalentBridge
                </Link>
                <Link
                  to="/ai-assistant"
                  className="px-5 py-3 text-sm font-semibold bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                >
                  Launch AI Career Assistant
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ECOSYSTEM_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                    <span>{partner.name}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{partner.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
