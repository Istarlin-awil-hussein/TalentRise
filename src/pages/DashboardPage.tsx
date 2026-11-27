import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Edit3,
  GraduationCap,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AuthContext';
import {
  COUNTRIES_LIST,
  CREDENTIAL_CHECKLIST_STEPS,
  EDUCATION_LEVELS,
  JOB_CATEGORIES,
  READINESS_COUNTRY_GUIDES,
} from '../data/seedData';
import { calculateJobMatch, calculateProfileCompletion, formatShortDate } from '../utils/matching';

export const DashboardPage: React.FC = () => {
  const {
    user,
    jobs,
    applications,
    savedJobs,
    mentorshipRequests,
    resources,
    updateProfile,
  } = useApp();

  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(user?.fullName || '');
  const [editCountry, setEditCountry] = useState(user?.country || 'Germany');
  const [editField, setEditField] = useState(user?.professionalField || 'Software Development');
  const [editEducation, setEditEducation] = useState(user?.educationLevel || "Bachelor's Degree");
  const [editYears, setEditYears] = useState(String(user?.yearsExperience ?? 0));
  const [editHeadline, setEditHeadline] = useState(user?.headline || '');
  const [editBio, setEditBio] = useState(user?.bio || '');
  const [saveNotice, setSaveNotice] = useState('');

  const completion = useMemo(() => calculateProfileCompletion(user), [user]);

  const userApplications = useMemo(
    () => (user ? applications.filter((a) => a.userId === user.id) : []),
    [applications, user]
  );

  const userSavedJobs = useMemo(() => {
    if (!user) return [];
    const savedIds = new Set(savedJobs.filter((s) => s.userId === user.id).map((s) => s.jobId));
    return jobs.filter((j) => savedIds.has(j.id));
  }, [jobs, savedJobs, user]);

  const userMentorshipRequests = useMemo(
    () => (user ? mentorshipRequests.filter((m) => m.userId === user.id) : []),
    [mentorshipRequests, user]
  );

  const recommendedJobs = useMemo(() => {
    if (!user) return [];
    return [...jobs]
      .map((job) => ({ job, match: calculateJobMatch(user, job) }))
      .sort((a, b) => b.match.percentage - a.match.percentage)
      .slice(0, 3);
  }, [jobs, user]);

  const learningRecommendations = useMemo(() => {
    if (!user) return resources.slice(0, 3);
    const hasPendingCredentials = user.education.some(
      (e) => e.requiresRecognition && e.recognitionStatus !== 'Completed'
    );
    const prioritized = [...resources].sort((a, b) => {
      if (hasPendingCredentials && a.category === 'Credential Recognition') return -1;
      if (hasPendingCredentials && b.category === 'Credential Recognition') return 1;
      return 0;
    });
    return prioritized.slice(0, 3);
  }, [resources, user]);

  if (!user) return null;

  const credentialDone = CREDENTIAL_CHECKLIST_STEPS.filter(
    (s) => user.credentialChecklist[s.id] === 'Completed'
  ).length;
  const credentialPct = Math.round((credentialDone / CREDENTIAL_CHECKLIST_STEPS.length) * 100);

  const guide =
    READINESS_COUNTRY_GUIDES[user.preferredReadinessCountry] ||
    READINESS_COUNTRY_GUIDES['Germany'];
  const readinessDone = guide.checklist.filter((c) => Boolean(user.readinessChecklist[c.id])).length;
  const readinessPct = Math.round((readinessDone / guide.checklist.length) * 100);

  const skillCounts = {
    technical: user.skills.filter((s) => s.category === 'technical').length,
    professional: user.skills.filter((s) => s.category === 'professional').length,
    language: user.skills.filter((s) => s.category === 'language').length,
  };
  const maxSkillCount = Math.max(1, skillCounts.technical, skillCounts.professional, skillCounts.language);

  const openEditor = () => {
    setEditName(user.fullName);
    setEditCountry(user.country);
    setEditField(user.professionalField);
    setEditEducation(user.educationLevel);
    setEditYears(String(user.yearsExperience));
    setEditHeadline(user.headline);
    setEditBio(user.bio);
    setEditing(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;
    await updateProfile({
      ...user,
      fullName: editName.trim(),
      country: editCountry,
      professionalField: editField,
      educationLevel: editEducation,
      yearsExperience: Math.max(0, Number(editYears) || 0),
      headline: editHeadline.trim(),
      bio: editBio.trim(),
    });
    setEditing(false);
    setSaveNotice('Profile updated successfully.');
    setTimeout(() => setSaveNotice(''), 3000);
  };

  return (
    <div className="bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Welcome Header */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono text-teal-700 font-semibold uppercase tracking-wider">
              {user.role.replace('_', ' ')} workspace · {user.country}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F]">
              Welcome back, {user.fullName}
            </h1>
            <p className="text-sm text-slate-600">
              {user.headline || `${user.professionalField} · ${user.yearsExperience} years experience`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openEditor}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <Edit3 className="w-4 h-4" aria-hidden="true" />
              <span>Edit Profile</span>
            </button>
            <Link
              to="/ai-assistant"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>AI Career Assistant</span>
            </Link>
          </div>
        </div>

        {saveNotice && (
          <div
            role="status"
            className="p-3.5 rounded-lg bg-teal-50 border border-teal-200 text-sm text-teal-900 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{saveNotice}</span>
          </div>
        )}

        {/* Top KPI & Readiness Visualizations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Profile Completion</span>
              <span className="font-mono font-bold text-[#0A192F] tabular-nums">{completion}%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1D4ED8] rounded-full transition-all duration-300"
                style={{ width: `${completion}%` }}
              />
            </div>
            <p className="text-xs text-slate-600">
              {completion < 100
                ? 'Add portfolio links and experience entries to strengthen employer matching.'
                : 'Complete professional profile ready for employer discovery.'}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Credential Readiness</span>
              <span className="font-mono font-bold text-teal-700 tabular-nums">{credentialPct}%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-600 rounded-full transition-all duration-300"
                style={{ width: `${credentialPct}%` }}
              />
            </div>
            <Link
              to="/skills-credentials"
              className="text-xs font-semibold text-[#1D4ED8] hover:underline inline-block"
            >
              {credentialDone}/{CREDENTIAL_CHECKLIST_STEPS.length} recognition steps completed
            </Link>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Work Readiness ({guide.country})</span>
              <span className="font-mono font-bold text-[#0A192F] tabular-nums">{readinessPct}%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0F2544] rounded-full transition-all duration-300"
                style={{ width: `${readinessPct}%` }}
              />
            </div>
            <Link
              to="/work-readiness"
              className="text-xs font-semibold text-[#1D4ED8] hover:underline inline-block"
            >
              {readinessDone}/{guide.checklist.length} onboarding checks ready
            </Link>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
            <div className="text-xs text-slate-500">Active Pipeline</div>
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div>
                <div className="font-mono text-xl font-bold text-[#0A192F] tabular-nums">
                  {userApplications.length}
                </div>
                <div className="text-[11px] text-slate-500">Applied</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-[#0A192F] tabular-nums">
                  {userSavedJobs.length}
                </div>
                <div className="text-[11px] text-slate-500">Saved</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-[#0A192F] tabular-nums">
                  {userMentorshipRequests.length}
                </div>
                <div className="text-[11px] text-slate-500">Mentors</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 cols: Recommended Jobs & Applications */}
          <div className="lg:col-span-7 space-y-6">
            <section className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0A192F]">
                    Recommended Opportunities
                  </h2>
                  <p className="text-xs text-slate-500">
                    Ranked by live skill overlap with your {user.skills.length} listed skills
                  </p>
                </div>
                <Link
                  to="/opportunities"
                  className="text-xs font-semibold text-[#1D4ED8] hover:underline inline-flex items-center gap-1"
                >
                  <span>Browse all</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {recommendedJobs.map(({ job, match }) => (
                  <div key={job.id} className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs text-slate-500">
                        {job.field} · {job.workMode} · {job.location}
                      </div>
                      <h3 className="font-display text-base font-bold text-[#0A192F] mt-0.5">
                        {job.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">{job.organization}</p>
                      <p className="text-xs text-slate-500 mt-2">
                        Matched:{' '}
                        {match.matchedSkills.length > 0
                          ? match.matchedSkills.join(', ')
                          : 'Add relevant skills to compute overlap'}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono text-lg font-bold text-teal-700 tabular-nums">
                        {match.percentage}%
                      </div>
                      <div className="text-[11px] text-slate-500">match</div>
                      <Link
                        to="/opportunities"
                        className="mt-2 inline-block text-xs font-semibold text-[#1D4ED8] hover:underline"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-lg font-bold text-[#0A192F]">
                  Submitted Applications
                </h2>
                <Link to="/opportunities" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
                  Track status
                </Link>
              </div>
              {userApplications.length === 0 ? (
                <div className="py-6 text-center bg-slate-50 rounded-lg border border-slate-200">
                  <Briefcase className="w-6 h-6 text-slate-400 mx-auto mb-2" aria-hidden="true" />
                  <p className="text-sm text-slate-600">No job applications submitted yet.</p>
                  <Link
                    to="/opportunities"
                    className="mt-2 inline-block text-xs font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Explore matched opportunities
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs text-slate-500">
                        <th className="py-2 pr-4 font-medium">Role</th>
                        <th className="py-2 pr-4 font-medium">Status</th>
                        <th className="py-2 pr-4 font-medium text-right">Match</th>
                        <th className="py-2 font-medium text-right">Submitted</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {userApplications.map((app) => {
                        const job = jobs.find((j) => j.id === app.jobId);
                        return (
                          <tr key={app.id}>
                            <td className="py-3 pr-4">
                              <div className="font-semibold text-[#0A192F]">
                                {job?.title || 'Opportunity'}
                              </div>
                              <div className="text-xs text-slate-500">{job?.organization}</div>
                            </td>
                            <td className="py-3 pr-4 text-xs font-semibold text-[#1D4ED8]">
                              {app.status}
                            </td>
                            <td className="py-3 pr-4 text-right font-mono text-xs tabular-nums">
                              {app.matchPercentage}%
                            </td>
                            <td className="py-3 text-right text-xs text-slate-500 tabular-nums">
                              {formatShortDate(app.submittedAt)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* Saved Jobs & Mentorship Requests */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Bookmark className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold text-[#0A192F]">Saved Jobs</h2>
                </div>
                {userSavedJobs.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    Bookmark listings in Opportunities to compare requirements later.
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {userSavedJobs.map((job) => (
                      <li key={job.id} className="text-sm border-b border-slate-100 pb-2.5 last:border-none last:pb-0">
                        <Link to="/opportunities" className="font-semibold text-[#0A192F] hover:text-[#1D4ED8]">
                          {job.title}
                        </Link>
                        <div className="text-xs text-slate-500">
                          {job.organization} · {job.location}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold text-[#0A192F]">
                    Mentorship Requests
                  </h2>
                </div>
                {userMentorshipRequests.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    No mentorship requests sent yet. Browse mentors to book a session.
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {userMentorshipRequests.map((req) => (
                      <li key={req.id} className="text-sm border-b border-slate-100 pb-2.5 last:border-none last:pb-0">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#0A192F]">{req.mentorName}</span>
                          <span className="text-xs font-mono text-teal-700">{req.status}</span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{req.topic}</div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </div>

          {/* Right 5 cols: Skills Overview, Education, Experience, Learning */}
          <div className="lg:col-span-5 space-y-6">
            <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-[#0A192F]">
                  Skills Composition
                </h2>
                <Link
                  to="/skills-credentials"
                  className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  Manage skills
                </Link>
              </div>

              {/* Clean SVG/CSS Distribution Visualization */}
              <div className="space-y-3">
                {[
                  { label: 'Technical Skills', count: skillCounts.technical, color: 'bg-[#1D4ED8]' },
                  { label: 'Professional Skills', count: skillCounts.professional, color: 'bg-teal-600' },
                  { label: 'Languages', count: skillCounts.language, color: 'bg-[#0F2544]' },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-600">{bar.label}</span>
                      <span className="font-mono font-semibold text-[#0A192F] tabular-nums">
                        {bar.count}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${bar.color} rounded-full`}
                        style={{ width: `${Math.round((bar.count / maxSkillCount) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-1.5">
                {user.skills.length === 0 ? (
                  <span className="text-xs text-slate-500">No skills added yet.</span>
                ) : (
                  user.skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-md border border-slate-200"
                    >
                      {skill.name}
                    </span>
                  ))
                )}
              </div>
            </section>

            <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold text-[#0A192F]">
                    Education &amp; Credentials
                  </h2>
                </div>
                <Link
                  to="/skills-credentials"
                  className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  Update
                </Link>
              </div>
              {user.education.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Highest level listed: {user.educationLevel}. Add specific degrees in Skills &amp;
                  Credentials.
                </p>
              ) : (
                <div className="space-y-3">
                  {user.education.map((edu) => (
                    <div key={edu.id} className="text-sm border-b border-slate-100 pb-3 last:border-none last:pb-0">
                      <div className="font-semibold text-[#0A192F]">{edu.degree}</div>
                      <div className="text-xs text-slate-600">
                        {edu.institution} · {edu.country}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1">
                        {edu.verificationSource} · Recognition: {edu.recognitionStatus}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold text-[#0A192F]">
                    Work Experience
                  </h2>
                </div>
                <Link
                  to="/skills-credentials"
                  className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  Add role
                </Link>
              </div>
              {user.experience.length === 0 ? (
                <p className="text-xs text-slate-500">
                  {user.yearsExperience} years in {user.professionalField}. Add past roles to
                  improve profile completeness.
                </p>
              ) : (
                <div className="space-y-3">
                  {user.experience.map((exp) => (
                    <div key={exp.id} className="text-sm border-b border-slate-100 pb-3 last:border-none last:pb-0">
                      <div className="font-semibold text-[#0A192F]">{exp.title}</div>
                      <div className="text-xs text-slate-600">
                        {exp.organization} · {exp.startDate} – {exp.endDate}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold text-[#0A192F]">
                    Learning Recommendations
                  </h2>
                </div>
                <Link to="/resources" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
                  All guides
                </Link>
              </div>
              <ul className="space-y-2.5">
                {learningRecommendations.map((res) => (
                  <li key={res.id} className="border-b border-slate-100 pb-2.5 last:border-none last:pb-0">
                    <Link
                      to="/resources"
                      className="text-sm font-semibold text-[#0A192F] hover:text-[#1D4ED8]"
                    >
                      {res.title}
                    </Link>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {res.category} · {res.readingTime}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-heading"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl border border-slate-200 max-w-xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 id="edit-profile-heading" className="font-display text-xl font-bold text-[#0A192F]">
                Update Profile
              </h2>
              <button
                type="button"
                onClick={() => setEditing(false)}
                aria-label="Close modal"
                className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label htmlFor="edit-name" className="block text-sm font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  id="edit-name"
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="edit-country" className="block text-sm font-medium text-slate-700 mb-1">
                    Country of Residence
                  </label>
                  <select
                    id="edit-country"
                    value={editCountry}
                    onChange={(e) => setEditCountry(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    {COUNTRIES_LIST.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="edit-field" className="block text-sm font-medium text-slate-700 mb-1">
                    Professional Field
                  </label>
                  <select
                    id="edit-field"
                    value={editField}
                    onChange={(e) => setEditField(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    {JOB_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="edit-edu" className="block text-sm font-medium text-slate-700 mb-1">
                    Education Level
                  </label>
                  <select
                    id="edit-edu"
                    value={editEducation}
                    onChange={(e) => setEditEducation(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    {EDUCATION_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="edit-years" className="block text-sm font-medium text-slate-700 mb-1">
                    Years of Experience
                  </label>
                  <input
                    id="edit-years"
                    type="number"
                    min={0}
                    max={60}
                    value={editYears}
                    onChange={(e) => setEditYears(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="edit-headline" className="block text-sm font-medium text-slate-700 mb-1">
                  Professional Headline
                </label>
                <input
                  id="edit-headline"
                  type="text"
                  value={editHeadline}
                  onChange={(e) => setEditHeadline(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="edit-bio" className="block text-sm font-medium text-slate-700 mb-1">
                  Professional Summary
                </label>
                <textarea
                  id="edit-bio"
                  rows={3}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
