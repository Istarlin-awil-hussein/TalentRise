import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Link as LinkIcon,
  Plus,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AuthContext';
import {
  CREDENTIAL_CHECKLIST_STEPS,
  CREDENTIAL_GUIDANCE_MODULES,
} from '../data/seedData';
import { ChecklistStatus, EducationItem, ExperienceItem, SkillItem } from '../types';
import { sanitizeExternalUrl } from '../utils/matching';

const STATUS_OPTIONS: ChecklistStatus[] = ['Not started', 'In progress', 'Completed'];

export const SkillsCredentialsPage: React.FC = () => {
  const { user, updateProfile } = useApp();

  const [activeTab, setActiveTab] = useState<'builder' | 'checklist' | 'guidance'>('builder');
  const [feedback, setFeedback] = useState('');

  // Skill form
  const [skillName, setSkillName] = useState('');
  const [skillCategory, setSkillCategory] = useState<SkillItem['category']>('technical');
  const [skillProficiency, setSkillProficiency] =
    useState<SkillItem['proficiency']>('Intermediate');

  // Education form
  const [degree, setDegree] = useState('');
  const [institution, setInstitution] = useState('');
  const [eduCountry, setEduCountry] = useState('');
  const [fieldOfStudy, setFieldOfStudy] = useState('');
  const [gradYear, setGradYear] = useState('');
  const [credentialType, setCredentialType] =
    useState<EducationItem['credentialType']>('degree');
  const [requiresRecognition, setRequiresRecognition] = useState(true);
  const [recognitionStatus, setRecognitionStatus] = useState<ChecklistStatus>('Not started');

  // Experience form
  const [expTitle, setExpTitle] = useState('');
  const [expOrg, setExpOrg] = useState('');
  const [expCountry, setExpCountry] = useState('');
  const [expStart, setExpStart] = useState('');
  const [expEnd, setExpEnd] = useState('Present');
  const [expDesc, setExpDesc] = useState('');

  // Portfolio link form
  const [linkLabel, setLinkLabel] = useState('');
  const [linkUrl, setLinkUrl] = useState('');

  const notify = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3000);
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !skillName.trim()) return;
    const newSkill: SkillItem = {
      id: `sk-${Date.now()}`,
      name: skillName.trim(),
      category: skillCategory,
      proficiency: skillProficiency,
    };
    await updateProfile({ ...user, skills: [...user.skills, newSkill] });
    setSkillName('');
    notify(`Added skill "${newSkill.name}".`);
  };

  const handleRemoveSkill = async (id: string) => {
    if (!user) return;
    await updateProfile({ ...user, skills: user.skills.filter((s) => s.id !== id) });
  };

  const handleAddEducation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !degree.trim() || !institution.trim()) return;
    const item: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: degree.trim(),
      institution: institution.trim(),
      country: eduCountry.trim() || 'International',
      fieldOfStudy: fieldOfStudy.trim() || user.professionalField,
      graduationYear: gradYear.trim(),
      credentialType,
      requiresRecognition,
      recognitionStatus,
      verificationSource: 'Self-declared',
      notes: '',
    };
    await updateProfile({ ...user, education: [item, ...user.education] });
    setDegree('');
    setInstitution('');
    setEduCountry('');
    setFieldOfStudy('');
    setGradYear('');
    notify('Added self-declared educational qualification.');
  };

  const handleUpdateEducationStatus = async (id: string, status: ChecklistStatus) => {
    if (!user) return;
    await updateProfile({
      ...user,
      education: user.education.map((ed) =>
        ed.id === id ? { ...ed, recognitionStatus: status } : ed
      ),
    });
  };

  const handleRemoveEducation = async (id: string) => {
    if (!user) return;
    await updateProfile({ ...user, education: user.education.filter((e) => e.id !== id) });
  };

  const handleAddExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !expTitle.trim() || !expOrg.trim()) return;
    const item: ExperienceItem = {
      id: `exp-${Date.now()}`,
      title: expTitle.trim(),
      organization: expOrg.trim(),
      country: expCountry.trim() || 'International',
      startDate: expStart.trim() || '2022',
      endDate: expEnd.trim() || 'Present',
      description: expDesc.trim(),
    };
    await updateProfile({ ...user, experience: [item, ...user.experience] });
    setExpTitle('');
    setExpOrg('');
    setExpCountry('');
    setExpStart('');
    setExpEnd('Present');
    setExpDesc('');
    notify('Added previous employment record.');
  };

  const handleRemoveExperience = async (id: string) => {
    if (!user) return;
    await updateProfile({ ...user, experience: user.experience.filter((ex) => ex.id !== id) });
  };

  const handleAddPortfolioLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !linkLabel.trim() || !linkUrl.trim()) return;
    const safeUrl = sanitizeExternalUrl(linkUrl);
    if (!safeUrl) {
      notify('Please enter a valid http:// or https:// URL.');
      return;
    }
    await updateProfile({
      ...user,
      portfolioLinks: [
        ...user.portfolioLinks,
        { id: `pf-${Date.now()}`, label: linkLabel.trim(), url: safeUrl },
      ],
    });
    setLinkLabel('');
    setLinkUrl('');
    notify('Portfolio link saved.');
  };

  const handleRemoveLink = async (id: string) => {
    if (!user) return;
    await updateProfile({
      ...user,
      portfolioLinks: user.portfolioLinks.filter((l) => l.id !== id),
    });
  };

  const handleChecklistChange = async (stepId: string, status: ChecklistStatus) => {
    if (!user) return;
    await updateProfile({
      ...user,
      credentialChecklist: {
        ...user.credentialChecklist,
        [stepId]: status,
      },
    });
  };

  return (
    <div className="bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
            Track 01 · Skills &amp; Credential Recognition
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F]">
            Showcase Qualifications &amp; Plan Recognition Pathways
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
            Document your degrees, professional certifications, technical skills, languages, and work
            history in one structured portfolio, and track recognition readiness steps.
          </p>

          <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
            <span>
              <strong>Transparency Notice:</strong> Qualifications entered here are{' '}
              <strong>self-declared</strong> by the user. TalentBridge does{' '}
              <strong>not</strong> officially verify or accredit university degrees or statutory
              licenses; formal recognition must be completed through accredited national agencies
              (such as ENIC-NARIC, Anabin, or WES).
            </span>
          </div>

          {/* Segmented Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {[
              { id: 'builder', label: 'Qualifications & Skills Builder' },
              { id: 'checklist', label: 'Credential Readiness Checklist' },
              { id: 'guidance', label: 'Recognition & Bridging Guidance' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-[#0F2544] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {feedback && (
          <div
            role="status"
            className="p-3.5 rounded-lg bg-teal-50 border border-teal-200 text-sm text-teal-900 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}

        {!user && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0A192F]">
                Sign in to save your credentials &amp; checklist progress
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                You can explore the recognition guidance below right away, or sign in with a demo
                account to edit degrees, skills, and checklists.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg"
              >
                Sign In / Try Demo
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg"
              >
                Register
              </Link>
            </div>
          </div>
        )}

        {/* TAB 1: Builder */}
        {activeTab === 'builder' && user && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left column: Skills & Portfolio */}
            <div className="lg:col-span-5 space-y-6">
              <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#0A192F]">
                  Technical, Professional &amp; Language Skills
                </h2>
                <form onSubmit={handleAddSkill} className="space-y-3">
                  <div>
                    <label htmlFor="skill-name" className="block text-xs font-medium text-slate-700 mb-1">
                      Skill or Language Name
                    </label>
                    <input
                      id="skill-name"
                      type="text"
                      value={skillName}
                      onChange={(e) => setSkillName(e.target.value)}
                      placeholder="e.g., Python, Stakeholder Management, French"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="skill-cat" className="block text-xs font-medium text-slate-700 mb-1">
                        Category
                      </label>
                      <select
                        id="skill-cat"
                        value={skillCategory}
                        onChange={(e) => setSkillCategory(e.target.value as SkillItem['category'])}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="technical">Technical</option>
                        <option value="professional">Professional</option>
                        <option value="language">Language</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="skill-prof" className="block text-xs font-medium text-slate-700 mb-1">
                        Proficiency
                      </label>
                      <select
                        id="skill-prof"
                        value={skillProficiency}
                        onChange={(e) =>
                          setSkillProficiency(e.target.value as SkillItem['proficiency'])
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="Foundation">Foundation</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                        <option value="Native / Fluent">Native / Fluent</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Skill</span>
                  </button>
                </form>

                <div className="pt-3 border-t border-slate-100 space-y-2">
                  {user.skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex items-center justify-between py-2 px-3 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                    >
                      <div>
                        <span className="font-semibold text-[#0A192F]">{skill.name}</span>
                        <span className="text-xs text-slate-500 ml-2">
                          {skill.category} · {skill.proficiency}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill.id)}
                        aria-label={`Remove ${skill.name}`}
                        className="p-1 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <LinkIcon className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#0A192F]">Portfolio Links</h2>
                </div>
                <form onSubmit={handleAddPortfolioLink} className="space-y-3">
                  <input
                    type="text"
                    value={linkLabel}
                    onChange={(e) => setLinkLabel(e.target.value)}
                    placeholder="Label (e.g., GitHub, Case Study Deck)"
                    aria-label="Portfolio link label"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <input
                    type="url"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    placeholder="https://github.com/username"
                    aria-label="Portfolio URL"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F2544] hover:bg-slate-800 rounded-lg"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Link</span>
                  </button>
                </form>

                <div className="space-y-2 pt-2">
                  {user.portfolioLinks.map((link) => (
                    <div
                      key={link.id}
                      className="flex items-center justify-between py-2 px-3 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                    >
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#1D4ED8] hover:underline inline-flex items-center gap-1.5 truncate"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleRemoveLink(link.id)}
                        aria-label={`Remove ${link.label}`}
                        className="p-1 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right column: Degrees, Certifications & Previous Employment */}
            <div className="lg:col-span-7 space-y-6">
              <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#1D4ED8]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#0A192F]">
                    Educational Qualifications &amp; Certifications
                  </h2>
                </div>

                <form onSubmit={handleAddEducation} className="space-y-3 bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={degree}
                      onChange={(e) => setDegree(e.target.value)}
                      placeholder="Degree or certification title"
                      aria-label="Degree or certification title"
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    />
                    <input
                      type="text"
                      required
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="University or issuing body"
                      aria-label="Institution"
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    />
                    <input
                      type="text"
                      value={eduCountry}
                      onChange={(e) => setEduCountry(e.target.value)}
                      placeholder="Country of issue"
                      aria-label="Country of issue"
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    />
                    <input
                      type="text"
                      value={gradYear}
                      onChange={(e) => setGradYear(e.target.value)}
                      placeholder="Year completed (e.g., 2020)"
                      aria-label="Graduation year"
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    />
                    <select
                      value={credentialType}
                      onChange={(e) =>
                        setCredentialType(e.target.value as EducationItem['credentialType'])
                      }
                      aria-label="Credential type"
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="degree">University Degree</option>
                      <option value="certification">Professional Certification</option>
                      <option value="bridging_course">Bridging Course</option>
                    </select>
                    <select
                      value={recognitionStatus}
                      onChange={(e) => setRecognitionStatus(e.target.value as ChecklistStatus)}
                      aria-label="Recognition status"
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          Recognition: {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <label className="flex items-center gap-2 text-xs text-slate-700">
                    <input
                      type="checkbox"
                      checked={requiresRecognition}
                      onChange={(e) => setRequiresRecognition(e.target.checked)}
                      className="rounded border-slate-300 text-blue-700"
                    />
                    <span>Flag this qualification as requiring host-country formal recognition</span>
                  </label>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Save Qualification</span>
                  </button>
                </form>

                <div className="space-y-3">
                  {user.education.map((edu) => (
                    <div
                      key={edu.id}
                      className="p-4 rounded-lg border border-slate-200 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                    >
                      <div>
                        <div className="text-xs text-slate-500">
                          {edu.credentialType.replace('_', ' ')} · {edu.verificationSource}
                          {edu.requiresRecognition ? ' · Requires formal recognition' : ''}
                        </div>
                        <h3 className="font-display text-base font-bold text-[#0A192F] mt-0.5">
                          {edu.degree}
                        </h3>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {edu.institution} · {edu.country}{' '}
                          {edu.graduationYear ? `(${edu.graduationYear})` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          aria-label={`Recognition status for ${edu.degree}`}
                          value={edu.recognitionStatus}
                          onChange={(e) =>
                            handleUpdateEducationStatus(edu.id, e.target.value as ChecklistStatus)
                          }
                          className="px-2.5 py-1.5 text-xs border border-slate-300 rounded-md bg-white"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => handleRemoveEducation(edu.id)}
                          aria-label={`Remove ${edu.degree}`}
                          className="p-1.5 text-slate-400 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-teal-700" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#0A192F]">
                    Previous Employment History
                  </h2>
                </div>

                <form onSubmit={handleAddExperience} className="space-y-3 bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={expTitle}
                      onChange={(e) => setExpTitle(e.target.value)}
                      placeholder="Role title"
                      aria-label="Role title"
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    />
                    <input
                      type="text"
                      required
                      value={expOrg}
                      onChange={(e) => setExpOrg(e.target.value)}
                      placeholder="Organization"
                      aria-label="Organization"
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    />
                    <input
                      type="text"
                      value={expStart}
                      onChange={(e) => setExpStart(e.target.value)}
                      placeholder="Start (e.g., 2020-03)"
                      aria-label="Start date"
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    />
                    <input
                      type="text"
                      value={expEnd}
                      onChange={(e) => setExpEnd(e.target.value)}
                      placeholder="End (or Present)"
                      aria-label="End date"
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={expDesc}
                    onChange={(e) => setExpDesc(e.target.value)}
                    placeholder="Key responsibilities and measurable outcomes..."
                    aria-label="Experience description"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Employment Record</span>
                  </button>
                </form>

                <div className="space-y-3">
                  {user.experience.map((exp) => (
                    <div
                      key={exp.id}
                      className="p-4 rounded-lg border border-slate-200 flex items-start justify-between gap-3"
                    >
                      <div>
                        <h3 className="font-display text-base font-bold text-[#0A192F]">
                          {exp.title}
                        </h3>
                        <div className="text-xs text-slate-600 mt-0.5">
                          {exp.organization} · {exp.country} · {exp.startDate} – {exp.endDate}
                        </div>
                        {exp.description && (
                          <p className="text-sm text-slate-600 mt-2">{exp.description}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveExperience(exp.id)}
                        aria-label={`Remove ${exp.title}`}
                        className="p-1.5 text-slate-400 hover:text-red-600 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* TAB 2: Credential Readiness Checklist */}
        {activeTab === 'checklist' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0A192F]">
                Credential Readiness Checklist
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Track each preparation milestone from Not started to Completed.
              </p>
            </div>

            <div className="divide-y divide-slate-200">
              {CREDENTIAL_CHECKLIST_STEPS.map((step, index) => {
                const status: ChecklistStatus =
                  user?.credentialChecklist[step.id] || 'Not started';
                return (
                  <div
                    key={step.id}
                    className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 max-w-2xl">
                      <div className="text-xs font-mono text-[#1D4ED8]">
                        0{index + 1}. {step.category}
                      </div>
                      <h3 className="font-display text-base font-bold text-[#0A192F]">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600">{step.description}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {STATUS_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          disabled={!user}
                          onClick={() => handleChecklistChange(step.id, opt)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                            status === opt
                              ? opt === 'Completed'
                                ? 'bg-teal-700 text-white border-teal-700'
                                : opt === 'In progress'
                                ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                                : 'bg-slate-800 text-white border-slate-800'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 disabled:opacity-60'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: Guidance Modules */}
        {activeTab === 'guidance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CREDENTIAL_GUIDANCE_MODULES.map((mod) => (
              <article
                key={mod.id}
                className="bg-white rounded-xl border border-slate-200 p-6 space-y-3"
              >
                <div className="flex items-center gap-2 text-teal-700">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#0A192F]">{mod.title}</h2>
                </div>
                <p className="text-sm text-slate-600">{mod.summary}</p>
                <ul className="space-y-2 pt-2 border-t border-slate-100 text-sm text-slate-700">
                  {mod.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono text-xs text-[#1D4ED8] mt-1">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
