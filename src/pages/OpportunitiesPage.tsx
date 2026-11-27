import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookmarkCheck,
  Briefcase,
  CheckCircle2,
  MapPin,
  Plus,
  Search,
  Send,
  X,
} from 'lucide-react';
import { useApp } from '../context/AuthContext';
import { COUNTRIES_LIST, JOB_CATEGORIES } from '../data/seedData';
import {
  ExperienceLevel,
  JobCategory,
  JobOpportunity,
  JobType,
  WorkMode,
} from '../types';
import { calculateJobMatch, formatShortDate } from '../utils/matching';

export const OpportunitiesPage: React.FC = () => {
  const {
    user,
    jobs,
    applications,
    savedJobs,
    toggleSaveJob,
    submitApplication,
    saveJobListing,
  } = useApp();

  const [viewTab, setViewTab] = useState<'browse' | 'saved' | 'applications'>('browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('All');
  const [fieldFilter, setFieldFilter] = useState('All');
  const [workModeFilter, setWorkModeFilter] = useState('All');
  const [jobTypeFilter, setJobTypeFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');

  const [applyTarget, setApplyTarget] = useState<JobOpportunity | null>(null);
  const [coverNote, setCoverNote] = useState('');
  const [toast, setToast] = useState('');

  // Employer / Admin post opportunity modal
  const [showPostModal, setShowPostModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newOrg, setNewOrg] = useState('');
  const [newCountry, setNewCountry] = useState('Germany');
  const [newLocation, setNewLocation] = useState('');
  const [newWorkMode, setNewWorkMode] = useState<WorkMode>('Remote');
  const [newJobType, setNewJobType] = useState<JobType>('Full-time');
  const [newField, setNewField] = useState<JobCategory>('Software Development');
  const [newLevel, setNewLevel] = useState<ExperienceLevel>('Mid');
  const [newSkills, setNewSkills] = useState('');
  const [newDeadline, setNewDeadline] = useState('2027-01-15');
  const [newDesc, setNewDesc] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const userSavedIds = useMemo(() => {
    if (!user) return new Set<string>();
    return new Set(savedJobs.filter((s) => s.userId === user.id).map((s) => s.jobId));
  }, [savedJobs, user]);

  const userApplications = useMemo(() => {
    if (!user) return [];
    return applications.filter((a) => a.userId === user.id);
  }, [applications, user]);

  const appliedJobIds = useMemo(
    () => new Set(userApplications.map((a) => a.jobId)),
    [userApplications]
  );

  const filteredJobs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return jobs
      .filter((job) => {
        if (viewTab === 'saved' && !userSavedIds.has(job.id)) return false;
        if (countryFilter !== 'All' && job.country !== countryFilter) return false;
        if (fieldFilter !== 'All' && job.field !== fieldFilter) return false;
        if (workModeFilter !== 'All' && job.workMode !== workModeFilter) return false;
        if (jobTypeFilter !== 'All' && job.jobType !== jobTypeFilter) return false;
        if (levelFilter !== 'All' && job.experienceLevel !== levelFilter) return false;
        if (!q) return true;
        return (
          job.title.toLowerCase().includes(q) ||
          job.organization.toLowerCase().includes(q) ||
          job.location.toLowerCase().includes(q) ||
          job.description.toLowerCase().includes(q) ||
          job.requiredSkills.some((sk) => sk.toLowerCase().includes(q))
        );
      })
      .map((job) => ({
        job,
        match: calculateJobMatch(user, job),
      }));
  }, [
    jobs,
    viewTab,
    userSavedIds,
    countryFilter,
    fieldFilter,
    workModeFilter,
    jobTypeFilter,
    levelFilter,
    searchQuery,
    user,
  ]);

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyTarget || !user) return;
    const match = calculateJobMatch(user, applyTarget);
    const ok = await submitApplication(applyTarget.id, coverNote.trim(), match.percentage);
    if (ok) {
      setApplyTarget(null);
      setCoverNote('');
      showToast(`Application recorded for "${applyTarget.title}".`);
    }
  };

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newOrg.trim() || !newDesc.trim()) return;
    await saveJobListing({
      title: newTitle.trim(),
      organization: `${newOrg.trim()} (Demo Listing)`,
      country: newCountry,
      location: newLocation.trim() || newCountry,
      workMode: newWorkMode,
      jobType: newJobType,
      field: newField,
      experienceLevel: newLevel,
      requiredSkills: newSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      description: newDesc.trim(),
      deadline: newDeadline,
      isDemoListing: true,
      createdBy: user?.id,
    });
    setShowPostModal(false);
    setNewTitle('');
    setNewOrg('');
    setNewLocation('');
    setNewSkills('');
    setNewDesc('');
    showToast('Demonstration job listing published.');
  };

  return (
    <div className="bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Skills-Based Job Marketplace · Demonstration Listings
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F]">
              Explore Career Opportunities
            </h1>
            <p className="text-sm text-slate-600">
              All sample listings below are clearly marked as demonstration vacancies to illustrate
              transparent skills matching, filtering, saving, and application tracking.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {(user?.role === 'employer' || user?.role === 'admin') && (
              <button
                type="button"
                onClick={() => setShowPostModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Post Demo Listing</span>
              </button>
            )}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {[
                { id: 'browse', label: `All (${jobs.length})` },
                { id: 'saved', label: `Saved (${userSavedIds.size})` },
                { id: 'applications', label: `Applications (${userApplications.length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setViewTab(t.id as typeof viewTab)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    viewTab === t.id
                      ? 'bg-white text-[#0A192F] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {toast && (
          <div
            role="status"
            className="p-3.5 rounded-lg bg-teal-50 border border-teal-200 text-sm text-teal-900 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{toast}</span>
          </div>
        )}

        {/* Search & Filters */}
        {viewTab !== 'applications' && (
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-4 relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search title, skill, city, or organization..."
                  aria-label="Search opportunities"
                  className="w-full pl-10 pr-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="md:col-span-2">
                <select
                  aria-label="Filter by professional field"
                  value={fieldFilter}
                  onChange={(e) => setFieldFilter(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="All">All Fields</option>
                  {JOB_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  aria-label="Filter by country"
                  value={countryFilter}
                  onChange={(e) => setCountryFilter(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="All">All Countries</option>
                  {COUNTRIES_LIST.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  aria-label="Filter by work mode"
                  value={workModeFilter}
                  onChange={(e) => setWorkModeFilter(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="All">Remote &amp; Onsite</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Onsite">Onsite</option>
                </select>
              </div>

              <div className="md:col-span-2 grid grid-cols-2 gap-2">
                <select
                  aria-label="Filter by job type"
                  value={jobTypeFilter}
                  onChange={(e) => setJobTypeFilter(e.target.value)}
                  className="w-full px-2.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="All">All Types</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                </select>

                <select
                  aria-label="Filter by experience level"
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value)}
                  className="w-full px-2.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="All">All Levels</option>
                  <option value="Entry">Entry</option>
                  <option value="Mid">Mid</option>
                  <option value="Senior">Senior</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Applications Tracker View */}
        {viewTab === 'applications' ? (
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="font-display text-lg font-bold text-[#0A192F] mb-4">
              My Submitted Applications
            </h2>
            {!user ? (
              <p className="text-sm text-slate-600">
                <Link to="/login" className="text-[#1D4ED8] font-semibold hover:underline">
                  Sign in
                </Link>{' '}
                to submit and track applications.
              </p>
            ) : userApplications.length === 0 ? (
              <div className="py-10 text-center">
                <Briefcase className="w-7 h-7 text-slate-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm text-slate-600">No applications recorded yet.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                {userApplications.map((app) => {
                  const job = jobs.find((j) => j.id === app.jobId);
                  return (
                    <div
                      key={app.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="text-xs text-slate-500">
                          {job?.field || 'Role'} · Applied {formatShortDate(app.submittedAt)}
                        </div>
                        <h3 className="font-display text-base font-bold text-[#0A192F]">
                          {job?.title || 'Opportunity'}
                        </h3>
                        <p className="text-xs text-slate-600">{job?.organization}</p>
                        {app.coverNote && (
                          <p className="text-xs text-slate-500 mt-1.5 max-w-2xl">
                            Note: {app.coverNote}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <span className="font-mono text-xs text-slate-600 tabular-nums">
                          {app.matchPercentage}% match
                        </span>
                        <span className="px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-xs font-semibold text-[#1D4ED8]">
                          {app.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
            <Briefcase className="w-8 h-8 text-slate-400 mx-auto mb-3" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#0A192F]">
              No matching opportunities found
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Try clearing one or more filters or broadening your search terms.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCountryFilter('All');
                setFieldFilter('All');
                setWorkModeFilter('All');
                setJobTypeFilter('All');
                setLevelFilter('All');
                setViewTab('browse');
              }}
              className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredJobs.map(({ job, match }) => {
              const isSaved = userSavedIds.has(job.id);
              const isApplied = appliedJobIds.has(job.id);
              return (
                <article
                  key={job.id}
                  className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                      <span>
                        {job.field} · {job.experienceLevel} level ·{' '}
                        {job.isDemoListing ? 'Demonstration listing' : 'Listing'}
                      </span>
                      {user && (
                        <span className="font-mono font-bold text-teal-700 tabular-nums">
                          {match.percentage}% skill match
                        </span>
                      )}
                    </div>

                    <h2 className="font-display text-xl font-bold text-[#0A192F]">{job.title}</h2>
                    <p className="text-sm font-medium text-slate-700 mt-0.5">{job.organization}</p>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-2">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {job.location} ({job.country})
                      </span>
                      <span>·</span>
                      <span>{job.workMode}</span>
                      <span>·</span>
                      <span>{job.jobType}</span>
                    </div>

                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">{job.description}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {job.requiredSkills.map((sk) => {
                        const isMatched = user && match.matchedSkills.includes(sk);
                        return (
                          <span
                            key={sk}
                            className={`px-2.5 py-1 text-xs rounded-md border ${
                              isMatched
                                ? 'bg-teal-50 border-teal-200 text-teal-800 font-medium'
                                : 'bg-slate-50 border-slate-200 text-slate-600'
                            }`}
                          >
                            {sk}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-slate-500 tabular-nums">
                      Deadline: {job.deadline}
                    </span>

                    <div className="flex items-center gap-2">
                      {user ? (
                        <>
                          <button
                            type="button"
                            onClick={() => toggleSaveJob(job.id)}
                            aria-label={isSaved ? 'Remove from saved jobs' : 'Save opportunity'}
                            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                              isSaved
                                ? 'border-[#1D4ED8] text-[#1D4ED8] bg-blue-50'
                                : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {isSaved ? (
                              <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            <span>{isSaved ? 'Saved' : 'Save'}</span>
                          </button>

                          {isApplied ? (
                            <span className="px-3.5 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg">
                              Applied
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setApplyTarget(job)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
                            >
                              <Send className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Apply</span>
                            </button>
                          )}
                        </>
                      ) : (
                        <Link
                          to="/login"
                          className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
                        >
                          Sign in to Apply
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Apply Modal */}
      {applyTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 id="apply-modal-title" className="font-display text-lg font-bold text-[#0A192F]">
                  Apply to {applyTarget.title}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">{applyTarget.organization}</p>
              </div>
              <button
                type="button"
                onClick={() => setApplyTarget(null)}
                aria-label="Close"
                className="p-1 text-slate-500 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApplySubmit} className="space-y-4">
              <div>
                <label htmlFor="cover-note" className="block text-sm font-medium text-slate-700 mb-1">
                  Brief Cover Note
                </label>
                <textarea
                  id="cover-note"
                  rows={4}
                  required
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Highlight your transferable skills, key projects, and availability..."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setApplyTarget(null)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Post Demo Job Modal */}
      {showPostModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="post-job-title"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl border border-slate-200 max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 id="post-job-title" className="font-display text-lg font-bold text-[#0A192F]">
                Publish Demonstration Listing
              </h2>
              <button
                type="button"
                onClick={() => setShowPostModal(false)}
                aria-label="Close"
                className="p-1 text-slate-500 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateJob} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Job title"
                  aria-label="Job title"
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  required
                  value={newOrg}
                  onChange={(e) => setNewOrg(e.target.value)}
                  placeholder="Organization name"
                  aria-label="Organization name"
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
                <select
                  value={newField}
                  onChange={(e) => setNewField(e.target.value as JobCategory)}
                  aria-label="Professional field"
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {JOB_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <select
                  value={newCountry}
                  onChange={(e) => setNewCountry(e.target.value)}
                  aria-label="Country"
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
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="City / Location"
                  aria-label="Location"
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
                <input
                  type="date"
                  value={newDeadline}
                  onChange={(e) => setNewDeadline(e.target.value)}
                  aria-label="Application deadline"
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
                <select
                  value={newWorkMode}
                  onChange={(e) => setNewWorkMode(e.target.value as WorkMode)}
                  aria-label="Work mode"
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Onsite">Onsite</option>
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={newJobType}
                    onChange={(e) => setNewJobType(e.target.value as JobType)}
                    aria-label="Job type"
                    className="px-2.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                  </select>
                  <select
                    value={newLevel}
                    onChange={(e) => setNewLevel(e.target.value as ExperienceLevel)}
                    aria-label="Experience level"
                    className="px-2.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="Entry">Entry</option>
                    <option value="Mid">Mid</option>
                    <option value="Senior">Senior</option>
                  </select>
                </div>
              </div>
              <input
                type="text"
                value={newSkills}
                onChange={(e) => setNewSkills(e.target.value)}
                placeholder="Required skills (comma-separated)"
                aria-label="Required skills"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={3}
                required
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Role overview and onboarding support..."
                aria-label="Job description"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
