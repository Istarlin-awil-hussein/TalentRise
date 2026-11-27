import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  MessageSquare,
  Search,
  Send,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AuthContext';
import { JOB_CATEGORIES } from '../data/seedData';
import { MentorProfile } from '../types';
import { formatShortDate } from '../utils/matching';

function getInitials(name: string): string {
  return name
    .replace(/^Dr\.\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

export const MentorshipPage: React.FC = () => {
  const {
    user,
    mentors,
    mentorshipRequests,
    networkingPosts,
    requestMentorship,
    createNetworkingPost,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'mentors' | 'requests' | 'network'>('mentors');
  const [searchQuery, setSearchQuery] = useState('');
  const [professionFilter, setProfessionFilter] = useState('All');

  const [selectedMentor, setSelectedMentor] = useState<MentorProfile | null>(null);
  const [requestTopic, setRequestTopic] = useState('CV & Portfolio Review');
  const [requestMessage, setRequestMessage] = useState('');
  const [toast, setToast] = useState('');

  // Networking post form
  const [postCircle, setPostCircle] = useState('Software & Cloud Engineering');
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const filteredMentors = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return mentors.filter((m) => {
      if (professionFilter !== 'All' && m.professionalArea !== professionFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.roleTitle.toLowerCase().includes(q) ||
        m.bio.toLowerCase().includes(q) ||
        m.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [mentors, professionFilter, searchQuery]);

  const userRequests = useMemo(() => {
    if (!user) return [];
    return mentorshipRequests.filter((r) => r.userId === user.id);
  }, [mentorshipRequests, user]);

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMentor || !user || !requestMessage.trim()) return;
    const ok = await requestMentorship(selectedMentor, requestTopic, requestMessage.trim());
    if (ok) {
      showToast(`Mentorship request sent to ${selectedMentor.name}.`);
      setSelectedMentor(null);
      setRequestMessage('');
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !postTitle.trim() || !postBody.trim()) return;
    await createNetworkingPost(postCircle, postTitle.trim(), postBody.trim());
    setPostTitle('');
    setPostBody('');
    showToast('Discussion post published to the professional circle.');
  };

  return (
    <div className="bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Track 03 · Mentorship &amp; Professional Networking
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F]">
              Connect with Industry Mentors &amp; Peer Circles
            </h1>
            <p className="text-sm text-slate-600">
              All mentors listed below are clearly identified demonstration mentor accounts showcasing
              1-on-1 coaching requests, topic matching, and professional networking circles.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto">
            {[
              { id: 'mentors', label: `Mentors (${mentors.length})` },
              { id: 'requests', label: `My Requests (${userRequests.length})` },
              { id: 'network', label: `Networking (${networkingPosts.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  activeTab === t.id
                    ? 'bg-white text-[#0A192F] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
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

        {/* TAB 1: Mentors Directory */}
        {activeTab === 'mentors' && (
          <>
            <div className="bg-white rounded-xl border border-slate-200 p-5 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-7 relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search mentors by name, skill, or area..."
                  aria-label="Search mentors"
                  className="w-full pl-10 pr-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div className="md:col-span-5">
                <select
                  aria-label="Filter mentors by profession"
                  value={professionFilter}
                  onChange={(e) => setProfessionFilter(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="All">All Professional Areas</option>
                  {JOB_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredMentors.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
                <Users className="w-7 h-7 text-slate-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm text-slate-600">No mentors matched your current filter.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMentors.map((mentor) => (
                  <article
                    key={mentor.id}
                    className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-lg bg-[#0F2544] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                            {getInitials(mentor.name)}
                          </div>
                          <div>
                            <h2 className="font-display text-base font-bold text-[#0A192F]">
                              {mentor.name}
                            </h2>
                            <p className="text-xs text-slate-600">{mentor.roleTitle}</p>
                          </div>
                        </div>
                      </div>

                      <div className="text-xs text-slate-500 mt-3">
                        {mentor.professionalArea} · {mentor.yearsExperience} yrs exp ·{' '}
                        {mentor.availability}
                      </div>
                      <p className="text-xs text-teal-700 font-medium mt-1">
                        {mentor.organization} · {mentor.country}
                      </p>

                      <p className="text-sm text-slate-600 mt-3 leading-relaxed">{mentor.bio}</p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {mentor.skills.map((sk) => (
                          <span
                            key={sk}
                            className="px-2 py-0.5 text-xs bg-slate-50 border border-slate-200 text-slate-600 rounded-md"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-500">
                        Languages: {mentor.languages.join(', ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedMentor(mentor)}
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg whitespace-nowrap"
                      >
                        View &amp; Request
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {/* TAB 2: My Mentorship Requests */}
        {activeTab === 'requests' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="font-display text-lg font-bold text-[#0A192F] mb-4">
              Mentorship Request Tracker
            </h2>
            {!user ? (
              <p className="text-sm text-slate-600">
                <Link to="/login" className="text-[#1D4ED8] font-semibold hover:underline">
                  Sign in
                </Link>{' '}
                to request mentorship sessions and track replies.
              </p>
            ) : userRequests.length === 0 ? (
              <div className="py-10 text-center">
                <UserCheck className="w-7 h-7 text-slate-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm text-slate-600">
                  You haven&apos;t requested any mentorship sessions yet.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                {userRequests.map((req) => (
                  <div
                    key={req.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs text-slate-500">
                        Requested {formatShortDate(req.createdAt)} · Topic: {req.topic}
                      </div>
                      <h3 className="font-display text-base font-bold text-[#0A192F] mt-0.5">
                        {req.mentorName}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">{req.message}</p>
                    </div>
                    <span className="px-3 py-1 rounded-md bg-teal-50 border border-teal-200 text-xs font-semibold text-teal-800 shrink-0 self-start sm:self-center">
                      {req.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Professional Networking Circles */}
        {activeTab === 'network' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5">
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#1D4ED8]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#0A192F]">
                    Share with a Professional Circle
                  </h2>
                </div>
                {user ? (
                  <form onSubmit={handleCreatePost} className="space-y-3">
                    <div>
                      <label htmlFor="circle-select" className="block text-xs font-medium text-slate-700 mb-1">
                        Community Circle
                      </label>
                      <select
                        id="circle-select"
                        value={postCircle}
                        onChange={(e) => setPostCircle(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                      >
                        <option>Software &amp; Cloud Engineering</option>
                        <option>Data &amp; Analytics Circle</option>
                        <option>Healthcare Pathways</option>
                        <option>Finance &amp; Operations</option>
                        <option>Humanitarian &amp; Project Management</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="post-title" className="block text-xs font-medium text-slate-700 mb-1">
                        Topic Title
                      </label>
                      <input
                        id="post-title"
                        type="text"
                        required
                        value={postTitle}
                        onChange={(e) => setPostTitle(e.target.value)}
                        placeholder="Ask a question or share a credential tip..."
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label htmlFor="post-body" className="block text-xs font-medium text-slate-700 mb-1">
                        Message
                      </label>
                      <textarea
                        id="post-body"
                        rows={3}
                        required
                        value={postBody}
                        onChange={(e) => setPostBody(e.target.value)}
                        placeholder="Write your discussion note..."
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Post Discussion</span>
                    </button>
                  </form>
                ) : (
                  <p className="text-sm text-slate-600">
                    <Link to="/login" className="text-[#1D4ED8] font-semibold hover:underline">
                      Sign in
                    </Link>{' '}
                    to publish insights or questions in community circles.
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {networkingPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-xl border border-slate-200 p-6 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-teal-700">{post.circle}</span>
                    <span className="tabular-nums">{formatShortDate(post.createdAt)}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0A192F]">{post.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{post.body}</p>
                  <div className="pt-2 text-xs text-slate-500">
                    Posted by <span className="font-medium text-slate-700">{post.authorName}</span>{' '}
                    ({post.authorRole}) · {post.repliesCount} replies
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mentor Profile & Request Modal */}
      {selectedMentor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mentor-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl border border-slate-200 max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs text-teal-700 font-semibold">
                  {selectedMentor.professionalArea} · Demonstration Mentor
                </div>
                <h2 id="mentor-modal-title" className="font-display text-xl font-bold text-[#0A192F]">
                  {selectedMentor.name}
                </h2>
                <p className="text-xs text-slate-600">
                  {selectedMentor.roleTitle} at {selectedMentor.organization}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMentor(null)}
                aria-label="Close"
                className="p-1 text-slate-500 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{selectedMentor.bio}</p>

            {user ? (
              <form onSubmit={handleRequestSubmit} className="space-y-4 pt-3 border-t border-slate-200">
                <div>
                  <label htmlFor="mreq-topic" className="block text-sm font-medium text-slate-700 mb-1">
                    Session Focus
                  </label>
                  <select
                    id="mreq-topic"
                    value={requestTopic}
                    onChange={(e) => setRequestTopic(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option>CV &amp; Portfolio Review</option>
                    <option>Mock Technical / Behavioral Interview</option>
                    <option>Credential &amp; Bridging Pathway Strategy</option>
                    <option>Local Industry Networking Advice</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="mreq-msg" className="block text-sm font-medium text-slate-700 mb-1">
                    Introduction &amp; Goals
                  </label>
                  <textarea
                    id="mreq-msg"
                    rows={3}
                    required
                    value={requestMessage}
                    onChange={(e) => setRequestMessage(e.target.value)}
                    placeholder="Briefly share your background and what you hope to discuss..."
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedMentor(null)}
                    className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
                  >
                    Send Mentorship Request
                  </button>
                </div>
              </form>
            ) : (
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs text-slate-600">Sign in to submit a mentorship request.</span>
                <Link
                  to="/login"
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg"
                >
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
