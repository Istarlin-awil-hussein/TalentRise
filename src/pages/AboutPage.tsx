import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Globe, Scale, Shield, Users } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';

const TRACKS = [
  {
    id: 'Track 01',
    title: 'Credential Recognition & Skills Validation',
    icon: Award,
    route: '/skills-credentials',
    cta: 'Open Skills & Credentials',
    summary:
      'Help displaced professionals showcase qualifications, skills, and work experience while providing clear guidance on recognition and certification pathways.',
    capabilities: [
      'Structured inventory for university degrees, certifications, technical skills, languages, and work history.',
      'Explicit distinction between self-declared qualifications and external official verification—never claiming unauthorized accreditation.',
      'Interactive Credential Readiness Checklist with Not started / In progress / Completed states.',
      'Guidance covering ENIC-NARIC, Anabin, bridging courses, and alternative evidence portfolios.',
    ],
  },
  {
    id: 'Track 02',
    title: 'Legal, Regulatory & Financial Access',
    icon: Scale,
    route: '/work-readiness',
    cta: 'Open Work Readiness',
    summary:
      'Provide work-readiness resources, contract education, financial literacy, and onboarding guidance tailored to host-country realities.',
    capabilities: [
      'Country-specific educational guides (Germany, UK, Canada, Netherlands, Sweden, Remote / International).',
      'Clear breakdowns of employment contracts, probation terms, payroll taxes, invoicing, and basic payment accounts.',
      'Interactive readiness checklist persisted to the user profile.',
      'Responsible disclaimers ensuring educational clarity without offering formal legal advice.',
    ],
  },
  {
    id: 'Track 03',
    title: 'Local Experience & Professional Networks',
    icon: Users,
    route: '/mentorship',
    cta: 'Explore Mentorship & Network',
    summary:
      'Connect professionals with mentors, employers, opportunities, and professional communities to overcome the local-network gap.',
    capabilities: [
      'Skills-matching job marketplace comparing user competencies against role requirements with transparent match percentages.',
      'Searchable demonstration mentor directory with structured 1-on-1 request tracking.',
      'Peer networking circles and an AI Career Assistant for CV preparation, cover letters, and interview practice.',
    ],
  },
];

const SDGS = [
  {
    code: 'SDG 4',
    name: 'Quality Education',
    impact:
      'Equips displaced professionals with bridging-course guidance, digital skills learning modules, and credential translation resources.',
  },
  {
    code: 'SDG 8',
    name: 'Decent Work and Economic Growth',
    impact:
      'Unlocks productive employment for experienced engineers, analysts, clinicians, educators, and coordinators through skills-first matching.',
  },
  {
    code: 'SDG 10',
    name: 'Reduced Inequalities',
    impact:
      'Lowers structural barriers caused by unfamiliar foreign degree titles and limited local referral networks.',
  },
  {
    code: 'SDG 16',
    name: 'Peace, Justice and Strong Institutions',
    impact:
      'Promotes transparent onboarding, contract literacy, fair financial practices, and privacy-respecting digital identity.',
  },
  {
    code: 'SDG 17',
    name: 'Partnerships for the Goals',
    impact:
      'Creates a shared workspace uniting employers, volunteer mentors, NGOs, and skills-training initiatives.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-slate-50">
      {/* Header Banner */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Initiative · Unlocking Displaced Talent: Pathways for Skilled Refugees
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A192F] tracking-tight">
              Bridging Global Talent to Meaningful Opportunity
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Millions of displaced professionals hold university degrees, specialized technical
              training, and years of leadership experience—yet encounter systemic barriers from
              unrecognized qualifications, unfamiliar regulatory systems, and lost professional
              networks. TalentBridge turns fragmented re-entry into a clear, dignified pathway.
            </p>
          </div>

          <div className="mt-10 rounded-xl overflow-hidden border border-slate-200 max-h-[420px]">
            <ResilientImage
              src="/src/assets/images/about_global_impact_1795767790560.jpg"
              alt="International innovation and career hub with professionals collaborating across modern workspaces"
              fallbackTitle="TalentBridge Global Pathways"
              className="w-full h-full object-cover max-h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* Three Solution Tracks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] tracking-tight">
            Three Core Solution Tracks
          </h2>
          <p className="text-slate-600 mt-2">
            Each platform pillar maps directly to the barriers faced by skilled refugees and
            displaced professionals.
          </p>
        </div>

        <div className="space-y-6">
          {TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <div
                key={track.id}
                className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-5 space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#1D4ED8]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{track.id}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0A192F]">{track.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{track.summary}</p>
                  <div className="pt-2">
                    <Link
                      to={track.route}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
                    >
                      <span>{track.cta}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-slate-50 rounded-lg border border-slate-200 p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                    Implemented Platform Capabilities
                  </h4>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {track.capabilities.map((cap, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-teal-700 font-semibold mt-0.5">
                          0{idx + 1}
                        </span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SDG Alignment */}
      <section className="bg-white border-t border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
            <Globe className="w-4 h-4" aria-hidden="true" />
            <span>Sustainable Development Impact</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] tracking-tight mb-8">
            Contribution to UN Sustainable Development Goals
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SDGS.map((sdg) => (
              <div key={sdg.code} className="p-6 rounded-xl border border-slate-200 bg-slate-50">
                <div className="font-mono text-xs font-bold text-[#1D4ED8]">{sdg.code}</div>
                <h3 className="font-display text-lg font-bold text-[#0A192F] mt-1">{sdg.name}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{sdg.impact}</p>
              </div>
            ))}

            <div className="p-6 rounded-xl border border-slate-200 bg-[#0F2544] text-white flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-teal-300">
                  <Shield className="w-4 h-4" aria-hidden="true" />
                  <span>Privacy &amp; Dignity Commitment</span>
                </div>
                <h3 className="font-display text-lg font-bold mt-2">
                  Ethical by Design
                </h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  TalentBridge never requests refugee identification numbers, asylum case numbers, or
                  sensitive identity documents, and maintains strict row-level ownership when hosted
                  persistence is enabled.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
