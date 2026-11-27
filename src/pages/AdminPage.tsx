import React, { useMemo, useState } from 'react';
import {
  Activity,
  Briefcase,
  CheckCircle2,
  Edit3,
  Plus,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AuthContext';
import { COUNTRIES_LIST, JOB_CATEGORIES, RESOURCE_CATEGORIES } from '../data/seedData';
import {
  ApplicationStatus,
  ExperienceLevel,
  JobCategory,
  JobOpportunity,
  JobType,
  MentorshipRequest,
  ResourceArticle,
  ResourceCategory,
  WorkMode,
} from '../types';
import { formatShortDate } from '../utils/matching';

export const AdminPage: React.FC = () => {
  const {
    user,
    allUsers,
    jobs,
    applications,
    mentorshipRequests,
    resources,
    activityLog,
    isSupabaseMode,
    saveJobListing,
    deleteJobListing,
    saveResource,
    deleteResource,
    updateMentorshipStatus,
    updateApplicationStatus,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'jobs' | 'resources' | 'requests' | 'activity'>(
    'overview'
  );
  const [notice, setNotice] = useState('');

  // Job Edit/Create Modal state
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [editingJobId, setEditingJobId] = useState<string | undefined>(undefined);
  const [jTitle, setJTitle] = useState('');
  const [jOrg, setJOrg] = useState('');
  const [jCountry, setJCountry] = useState('Germany');
  const [jLocation, setJLocation] = useState('');
  const [jWorkMode, setJWorkMode] = useState<WorkMode>('Remote');
  const [jJobType, setJJobType] = useState<JobType>('Full-time');
  const [jField, setJField] = useState<JobCategory>('Software Development');
  const [jLevel, setJLevel] = useState<ExperienceLevel>('Mid');
  const [jSkills, setJSkills] = useState('');
  const [jDeadline, setJDeadline] = useState('2027-01-20');
  const [jDesc, setJDesc] = useState('');

  // Resource Edit/Create Modal state
  const [resModalOpen, setResModalOpen] = useState(false);
  const [editingResId, setEditingResId] = useState<string | undefined>(undefined);
  const [rTitle, setRTitle] = useState('');
  const [rCategory, setRCategory] = useState<ResourceCategory>('Career Development');
  const [rTime, setRTime] = useState('5 min read');
  const [rDesc, setRDesc] = useState('');
  const [rContent, setRContent] = useState('');

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  };

  const metrics = useMemo(() => {
    const jobSeekers = allUsers.filter((u) => u.role === 'job_seeker').length;
    const employers = allUsers.filter((u) => u.role === 'employer').length;
    const mentorsCount = allUsers.filter((u) => u.role === 'mentor').length;
    return {
      totalUsers: allUsers.length,
      jobSeekers,
      employers,
      mentorsCount,
      jobsCount: jobs.length,
      appsCount: applications.length,
      mentorshipCount: mentorshipRequests.length,
      categoriesCount: new Set(jobs.map((j) => j.field)).size,
    };
  }, [allUsers, jobs, applications, mentorshipRequests]);

  const jobCategoryChart = useMemo(() => {
    const counts = new Map<string, number>();
    jobs.forEach((j) => counts.set(j.field, (counts.get(j.field) || 0) + 1));
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [jobs]);

  const skillsDistribution = useMemo(() => {
    const counts = new Map<string, number>();
    allUsers.forEach((u) =>
      u.skills.forEach((s) => counts.set(s.name, (counts.get(s.name) || 0) + 1))
    );
    jobs.forEach((j) =>
      j.requiredSkills.forEach((s) => counts.set(s, (counts.get(s) || 0) + 1))
    );
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
  }, [allUsers, jobs]);

  const appStatusBreakdown = useMemo(() => {
    const statuses: ApplicationStatus[] = [
      'Submitted',
      'Under review',
      'Shortlisted',
      'Interview',
      'Accepted',
      'Rejected',
    ];
    return statuses.map((s) => ({
      status: s,
      count: applications.filter((a) => a.status === s).length,
    }));
  }, [applications]);

  const openJobModal = (job?: JobOpportunity) => {
    if (job) {
      setEditingJobId(job.id);
      setJTitle(job.title);
      setJOrg(job.organization);
      setJCountry(job.country);
      setJLocation(job.location);
      setJWorkMode(job.workMode);
      setJJobType(job.jobType);
      setJField(job.field);
      setJLevel(job.experienceLevel);
      setJSkills(job.requiredSkills.join(', '));
      setJDeadline(job.deadline);
      setJDesc(job.description);
    } else {
      setEditingJobId(undefined);
      setJTitle('');
      setJOrg('');
      setJCountry('Germany');
      setJLocation('');
      setJWorkMode('Remote');
      setJJobType('Full-time');
      setJField('Software Development');
      setJLevel('Mid');
      setJSkills('');
      setJDeadline('2027-01-20');
      setJDesc('');
    }
    setJobModalOpen(true);
  };

  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveJobListing({
      id: editingJobId,
      title: jTitle.trim(),
      organization: jOrg.trim(),
      country: jCountry,
      location: jLocation.trim() || jCountry,
      workMode: jWorkMode,
      jobType: jJobType,
      field: jField,
      experienceLevel: jLevel,
      requiredSkills: jSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      description: jDesc.trim(),
      deadline: jDeadline,
      isDemoListing: true,
    });
    setJobModalOpen(false);
    showNotice(editingJobId ? 'Listing updated.' : 'New demonstration listing added.');
  };

  const openResModal = (res?: ResourceArticle) => {
    if (res) {
      setEditingResId(res.id);
      setRTitle(res.title);
      setRCategory(res.category);
      setRTime(res.readingTime);
      setRDesc(res.description);
      setRContent(res.content.join('\n\n'));
    } else {
      setEditingResId(undefined);
      setRTitle('');
      setRCategory('Career Development');
      setRTime('5 min read');
      setRDesc('');
      setRContent('');
    }
    setResModalOpen(true);
  };

  const handleSaveResource = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveResource({
      id: editingResId,
      title: rTitle.trim(),
      category: rCategory,
      readingTime: rTime.trim() || '5 min read',
      description: rDesc.trim(),
      content: rContent
        .split('\n\n')
        .map((p) => p.trim())
        .filter(Boolean),
      keyTakeaways: [],
    });
    setResModalOpen(false);
    showNotice(editingResId ? 'Resource updated.' : 'Educational resource added.');
  };

  if (!user || user.role !== 'admin') {
    return null;
  }

  const maxCatCount = Math.max(1, ...jobCategoryChart.map(([, c]) => c));
  const maxSkillCount = Math.max(1, ...skillsDistribution.map(([, c]) => c));

  return (
    <div className="bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Admin Header */}
        <div className="bg-[#0F2544] text-white rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-teal-300 uppercase tracking-wider">
              {isSupabaseMode
                ? 'Supabase RBAC · Administrator Console'
                : 'Demo Administrator Access · Local Browser Storage'}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
              TalentBridge Administration Console
            </h1>
            <p className="text-sm text-slate-300 mt-1">
              Manage demonstration job listings, educational resources, mentorship requests, and
              platform analytics.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-white/10 p-1 rounded-lg">
            {[
              { id: 'overview', label: 'Analytics' },
              { id: 'jobs', label: `Jobs (${jobs.length})` },
              { id: 'resources', label: `Resources (${resources.length})` },
              { id: 'requests', label: 'Mentorship & Apps' },
              { id: 'activity', label: 'Activity' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  activeTab === t.id
                    ? 'bg-white text-[#0F2544]'
                    : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {notice && (
          <div
            role="status"
            className="p-3.5 rounded-lg bg-teal-50 border border-teal-200 text-sm text-teal-900 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{notice}</span>
          </div>
        )}

        {/* OVERVIEW & CHARTS */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Users', value: metrics.totalUsers },
                { label: 'Job Seekers', value: metrics.jobSeekers },
                { label: 'Employers', value: metrics.employers },
                { label: 'Published Jobs', value: metrics.jobsCount },
                { label: 'Applications', value: metrics.appsCount },
                { label: 'Mentorship Requests', value: metrics.mentorshipCount },
                { label: 'Active Categories', value: metrics.categoriesCount },
                { label: 'Activity Events', value: activityLog.length },
              ].map((kpi) => (
                <div key={kpi.label} className="bg-white rounded-xl border border-slate-200 p-5">
                  <div className="text-xs text-slate-500">{kpi.label}</div>
                  <div className="font-mono text-2xl font-bold text-[#0A192F] mt-1 tabular-nums">
                    {kpi.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Chart 1: User Role Mix */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold text-[#0A192F]">
                    User Registration &amp; Role Distribution
                  </h2>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'Job Seekers', count: metrics.jobSeekers, color: 'bg-[#1D4ED8]' },
                    { label: 'Employers', count: metrics.employers, color: 'bg-teal-600' },
                    { label: 'Mentors', count: metrics.mentorsCount, color: 'bg-[#0F2544]' },
                  ].map((row) => (
                    <div key={row.label} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-700">{row.label}</span>
                        <span className="font-mono font-semibold tabular-nums">{row.count}</span>
                      </div>
                      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${row.color} rounded-full`}
                          style={{
                            width: `${Math.round(
                              (row.count / Math.max(1, metrics.totalUsers)) * 100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart 2: Applications Pipeline */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold text-[#0A192F]">
                    Applications by Status
                  </h2>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2">
                  {appStatusBreakdown.map((item) => (
                    <div
                      key={item.status}
                      className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center"
                    >
                      <div className="font-mono text-lg font-bold text-[#0A192F] tabular-nums">
                        {item.count}
                      </div>
                      <div className="text-[11px] text-slate-600 mt-1">{item.status}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart 3: Job Categories */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display text-base font-bold text-[#0A192F]">
                  Job Categories Coverage
                </h2>
                <div className="space-y-2.5">
                  {jobCategoryChart.map(([cat, count]) => (
                    <div key={cat} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-700">{cat}</span>
                        <span className="font-mono font-semibold tabular-nums">{count}</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#1D4ED8] rounded-full"
                          style={{ width: `${Math.round((count / maxCatCount) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart 4: Skills Distribution */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display text-base font-bold text-[#0A192F]">
                  Top Professional Skills Distribution
                </h2>
                <div className="space-y-2.5">
                  {skillsDistribution.map(([skill, count]) => (
                    <div key={skill} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-700">{skill}</span>
                        <span className="font-mono font-semibold tabular-nums">{count}</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-teal-600 rounded-full"
                          style={{ width: `${Math.round((count / maxSkillCount) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* JOBS MANAGEMENT */}
        {activeTab === 'jobs' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#0A192F]">
                Manage Demonstration Job Listings
              </h2>
              <button
                type="button"
                onClick={() => openJobModal()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Opportunity</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2.5 pr-4 font-medium">Role Title</th>
                    <th className="py-2.5 pr-4 font-medium">Category</th>
                    <th className="py-2.5 pr-4 font-medium">Location</th>
                    <th className="py-2.5 pr-4 font-medium">Deadline</th>
                    <th className="py-2.5 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {jobs.map((job) => (
                    <tr key={job.id}>
                      <td className="py-3 pr-4">
                        <div className="font-semibold text-[#0A192F]">{job.title}</div>
                        <div className="text-xs text-slate-500">{job.organization}</div>
                      </td>
                      <td className="py-3 pr-4 text-xs text-slate-700">{job.field}</td>
                      <td className="py-3 pr-4 text-xs text-slate-600">
                        {job.location} ({job.workMode})
                      </td>
                      <td className="py-3 pr-4 text-xs font-mono tabular-nums text-slate-600">
                        {job.deadline}
                      </td>
                      <td className="py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openJobModal(job)}
                            aria-label={`Edit ${job.title}`}
                            className="p-1.5 text-slate-500 hover:text-[#1D4ED8]"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteJobListing(job.id);
                              showNotice(`Removed "${job.title}".`);
                            }}
                            aria-label={`Delete ${job.title}`}
                            className="p-1.5 text-slate-500 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* RESOURCES MANAGEMENT */}
        {activeTab === 'resources' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#0A192F]">
                Manage Educational Resources
              </h2>
              <button
                type="button"
                onClick={() => openResModal()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Resource</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {resources.map((res) => (
                <div key={res.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#1D4ED8] font-semibold">
                      {res.category} · {res.readingTime}
                    </div>
                    <div className="font-semibold text-sm text-[#0A192F]">{res.title}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openResModal(res)}
                      aria-label={`Edit ${res.title}`}
                      className="p-1.5 text-slate-500 hover:text-[#1D4ED8]"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteResource(res.id);
                        showNotice(`Removed resource "${res.title}".`);
                      }}
                      aria-label={`Delete ${res.title}`}
                      className="p-1.5 text-slate-500 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MENTORSHIP & APPLICATIONS REVIEW */}
        {activeTab === 'requests' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0A192F]">
                Review Mentorship Requests
              </h2>
              <div className="divide-y divide-slate-100">
                {mentorshipRequests.map((req) => (
                  <div key={req.id} className="py-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-[#0A192F]">
                        {req.requesterName} → {req.mentorName}
                      </span>
                      <select
                        aria-label={`Status for mentorship request ${req.id}`}
                        value={req.status}
                        onChange={(e) =>
                          updateMentorshipStatus(
                            req.id,
                            e.target.value as MentorshipRequest['status']
                          )
                        }
                        className="px-2.5 py-1 text-xs border border-slate-300 rounded-md bg-white"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="Completed">Completed</option>
                        <option value="Declined">Declined</option>
                      </select>
                    </div>
                    <p className="text-xs text-slate-600">{req.topic}: {req.message}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0A192F]">
                Review Submitted Applications
              </h2>
              <div className="divide-y divide-slate-100">
                {applications.map((app) => {
                  const job = jobs.find((j) => j.id === app.jobId);
                  return (
                    <div key={app.id} className="py-3.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="font-semibold text-sm text-[#0A192F]">
                            {app.applicantName}
                          </div>
                          <div className="text-xs text-slate-500">
                            {job?.title || app.jobId} · {app.matchPercentage}% match
                          </div>
                        </div>
                        <select
                          aria-label={`Status for application ${app.id}`}
                          value={app.status}
                          onChange={(e) =>
                            updateApplicationStatus(app.id, e.target.value as ApplicationStatus)
                          }
                          className="px-2.5 py-1 text-xs border border-slate-300 rounded-md bg-white"
                        >
                          <option value="Submitted">Submitted</option>
                          <option value="Under review">Under review</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Interview">Interview</option>
                          <option value="Accepted">Accepted</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* PLATFORM ACTIVITY LOG */}
        {activeTab === 'activity' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#0A192F]">
                Platform Activity Log
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {activityLog.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                  <div>
                    <span className="font-semibold text-[#0A192F]">{item.actor}</span>{' '}
                    <span className="text-slate-600">— {item.action}</span>
                  </div>
                  <div className="text-xs text-slate-500 font-mono tabular-nums shrink-0">
                    {item.category} · {formatShortDate(item.timestamp)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Job Modal */}
      {jobModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl border border-slate-200 max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#0A192F]">
                {editingJobId ? 'Edit Opportunity' : 'Add Opportunity'}
              </h2>
              <button
                type="button"
                onClick={() => setJobModalOpen(false)}
                aria-label="Close"
                className="p-1 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveJob} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={jTitle}
                  onChange={(e) => setJTitle(e.target.value)}
                  placeholder="Job title"
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  required
                  value={jOrg}
                  onChange={(e) => setJOrg(e.target.value)}
                  placeholder="Organization"
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
                <select
                  value={jField}
                  onChange={(e) => setJField(e.target.value as JobCategory)}
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {JOB_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <select
                  value={jCountry}
                  onChange={(e) => setJCountry(e.target.value)}
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {COUNTRIES_LIST.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={jLocation}
                  onChange={(e) => setJLocation(e.target.value)}
                  placeholder="City / Location"
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
                <input
                  type="date"
                  value={jDeadline}
                  onChange={(e) => setJDeadline(e.target.value)}
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
                <select
                  value={jWorkMode}
                  onChange={(e) => setJWorkMode(e.target.value as WorkMode)}
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Onsite">Onsite</option>
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={jJobType}
                    onChange={(e) => setJJobType(e.target.value as JobType)}
                    className="px-2 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                  </select>
                  <select
                    value={jLevel}
                    onChange={(e) => setJLevel(e.target.value as ExperienceLevel)}
                    className="px-2 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="Entry">Entry</option>
                    <option value="Mid">Mid</option>
                    <option value="Senior">Senior</option>
                  </select>
                </div>
              </div>
              <input
                type="text"
                value={jSkills}
                onChange={(e) => setJSkills(e.target.value)}
                placeholder="Required skills (comma-separated)"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={3}
                required
                value={jDesc}
                onChange={(e) => setJDesc(e.target.value)}
                placeholder="Description"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setJobModalOpen(false)}
                  className="px-4 py-2 text-sm bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg"
                >
                  Save Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Resource Modal */}
      {resModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#0A192F]">
                {editingResId ? 'Edit Resource' : 'Add Resource'}
              </h2>
              <button
                type="button"
                onClick={() => setResModalOpen(false)}
                aria-label="Close"
                className="p-1 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveResource} className="space-y-3">
              <input
                type="text"
                required
                value={rTitle}
                onChange={(e) => setRTitle(e.target.value)}
                placeholder="Article title"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={rCategory}
                  onChange={(e) => setRCategory(e.target.value as ResourceCategory)}
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {RESOURCE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={rTime}
                  onChange={(e) => setRTime(e.target.value)}
                  placeholder="Reading time (e.g., 6 min read)"
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <input
                type="text"
                required
                value={rDesc}
                onChange={(e) => setRDesc(e.target.value)}
                placeholder="Short summary"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={4}
                required
                value={rContent}
                onChange={(e) => setRContent(e.target.value)}
                placeholder="Article body paragraphs (separate with blank lines)"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setResModalOpen(false)}
                  className="px-4 py-2 text-sm bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg"
                >
                  Save Resource
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
