import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import { useApp } from '../context/AuthContext';

const PRIMARY_NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/opportunities', label: 'Opportunities' },
  { to: '/skills-credentials', label: 'Skills & Credentials' },
  { to: '/work-readiness', label: 'Work Readiness' },
  { to: '/mentorship', label: 'Mentorship' },
  { to: '/resources', label: 'Resources' },
];

export const MainLayout: React.FC = () => {
  const { user, logout, isSupabaseMode } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-lg font-display font-bold tracking-tight text-[#0A192F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 rounded-sm"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="28" height="28" rx="6" fill="#0F2544" />
              <path
                d="M5 19C7.5 13 11 10 14 10C17 10 20.5 13 23 19"
                stroke="#2DD4BF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M7 19H21"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="14" cy="10" r="2.2" fill="#3B82F6" />
            </svg>
            <span>TalentBridge</span>
          </Link>

          {/* Zone 2: Clean single-line typography navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-slate-600"
          >
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#1D4ED8] border-[#1D4ED8] font-semibold'
                      : 'border-transparent hover:text-[#0A192F] hover:border-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary Auth / Workspace Action */}
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <Link
              to="/ai-assistant"
              className="text-[13px] font-medium text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0 px-2.5 py-1.5 rounded-md hover:bg-teal-50 transition-colors"
            >
              AI Assistant
            </Link>
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="text-[13px] font-medium text-slate-700 hover:text-[#0A192F] whitespace-nowrap shrink-0 px-2.5 py-1.5"
                  >
                    Admin
                  </Link>
                )}
                <Link
                  to="/dashboard"
                  className="px-4 py-2 text-[13px] font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Sign out"
                  title="Sign out"
                  className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-[13px] font-medium text-slate-700 hover:text-[#0A192F] whitespace-nowrap shrink-0 px-3 py-2"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-[13px] font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-700 min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            <nav aria-label="Mobile navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-sm font-medium ${
                      isActive
                        ? 'bg-blue-50 text-[#1D4ED8] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/ai-assistant"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-teal-50 text-teal-800 font-semibold'
                      : 'text-teal-700 hover:bg-teal-50'
                  }`
                }
              >
                AI Career Assistant
              </NavLink>
            </nav>

            <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center gap-3">
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg"
                  >
                    Dashboard
                  </Link>
                  {user.role === 'admin' && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg"
                    >
                      Admin Console
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg"
                  >
                    Create Profile
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-[#0A192F] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-white font-display font-bold text-lg">
                <span>TalentBridge</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                From Skills to Opportunities. From Potential to Progress.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Your Skills Deserve Recognition. Your Future Deserves Opportunity.
              </p>
              <p className="text-xs text-teal-300 pt-1">
                {isSupabaseMode
                  ? 'Connected to hosted Supabase persistence.'
                  : 'Running in self-contained browser Demo Mode (localStorage).'}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Platform Tracks</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <Link to="/skills-credentials" className="hover:text-white transition-colors">
                    Skills &amp; Credential Recognition
                  </Link>
                </li>
                <li>
                  <Link to="/work-readiness" className="hover:text-white transition-colors">
                    Work &amp; Financial Readiness
                  </Link>
                </li>
                <li>
                  <Link to="/mentorship" className="hover:text-white transition-colors">
                    Mentorship &amp; Networking
                  </Link>
                </li>
                <li>
                  <Link to="/opportunities" className="hover:text-white transition-colors">
                    Job Opportunities Marketplace
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Tools &amp; Learning</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <Link to="/ai-assistant" className="hover:text-white transition-colors">
                    AI Career Assistant
                  </Link>
                </li>
                <li>
                  <Link to="/resources" className="hover:text-white transition-colors">
                    Learning &amp; Resource Centre
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About &amp; Hackathon Tracks
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="hover:text-white transition-colors">
                    Professional Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">UN SDG Alignment &amp; Ethics</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                Aligned with SDG 4 (Quality Education), SDG 8 (Decent Work), SDG 10 (Reduced
                Inequalities), SDG 16 (Strong Institutions), and SDG 17 (Partnerships).
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                TalentBridge respects user privacy and dignity: no refugee ID numbers or sensitive
                identity documents are requested. Guidance does not constitute formal legal advice
                or official credential verification.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>TalentBridge – Unlocking Displaced Talent · Pathways for Skilled Refugees</p>
            <div className="flex items-center gap-5">
              <Link to="/login" className="hover:text-white transition-colors">
                Account Sign In
              </Link>
              <Link to="/admin" className="hover:text-white transition-colors">
                Administrator Console
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
