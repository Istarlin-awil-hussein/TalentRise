import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Shield } from 'lucide-react';
import { useApp } from '../context/AuthContext';
import { COUNTRIES_LIST, EDUCATION_LEVELS, JOB_CATEGORIES } from '../data/seedData';
import { UserRole } from '../types';

export const RegisterPage: React.FC = () => {
  const { register, isSupabaseMode } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<Exclude<UserRole, 'admin'>>('job_seeker');
  const [country, setCountry] = useState('Germany');
  const [professionalField, setProfessionalField] = useState('Software Development');
  const [educationLevel, setEducationLevel] = useState("Bachelor's Degree");
  const [skillsText, setSkillsText] = useState('');
  const [yearsExperience, setYearsExperience] = useState('2');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (!skillsText.trim()) {
      setError('Please list at least one professional or technical skill.');
      return;
    }
    const yrs = Number(yearsExperience);
    if (Number.isNaN(yrs) || yrs < 0 || yrs > 60) {
      setError('Please enter valid years of experience (0–60).');
      return;
    }

    setSubmitting(true);
    try {
      const result = await register({
        fullName,
        email,
        password,
        role,
        country,
        professionalField,
        educationLevel,
        skillsText,
        yearsExperience: yrs,
      });

      if (result.ok) {
        setSuccess('Profile created! Opening your dashboard...');
        setTimeout(() => navigate('/dashboard', { replace: true }), 400);
      } else {
        setError(result.error || 'Registration failed.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl border border-slate-200 p-6 sm:p-10">
        <div className="mb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F]">
            Create Your TalentBridge Profile
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Showcase your education, skills, and experience. We never ask for refugee ID numbers
            or sensitive identity documents.
          </p>
        </div>

        <div className="mb-6 p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-xs text-slate-600">
          <Shield className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {isSupabaseMode
              ? 'Hosted Supabase Mode: Your account is registered via Supabase Auth with private row-level protection.'
              : 'Demo Mode: Your registration is saved locally in your browser (localStorage) for instant demonstration and is not transmitted to an external server.'}
          </span>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div
            role="status"
            className="mb-5 p-3.5 rounded-lg bg-teal-50 border border-teal-200 text-sm text-teal-900 flex items-start gap-2.5"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Account Type Segmented Selector */}
          <fieldset>
            <legend className="block text-sm font-medium text-slate-700 mb-2">
              Account Type
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { value: 'job_seeker', label: 'Job seeker', hint: 'Explore roles & credentials' },
                { value: 'employer', label: 'Employer', hint: 'Post inclusive opportunities' },
                { value: 'mentor', label: 'Mentor', hint: 'Guide fellow professionals' },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setRole(option.value as Exclude<UserRole, 'admin'>)}
                  className={`p-3.5 rounded-lg border text-left transition-colors ${
                    role === option.value
                      ? 'border-[#1D4ED8] bg-blue-50/70 text-[#0A192F]'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div className="text-sm font-semibold">{option.label}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{option.hint}</div>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="reg-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Tariq Haddad"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.org"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label
                htmlFor="reg-password"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Password (min. 8 characters)
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className="w-full px-3.5 py-2.5 pr-11 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-country"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Country of Residence
              </label>
              <select
                id="reg-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {COUNTRIES_LIST.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="reg-field" className="block text-sm font-medium text-slate-700 mb-1.5">
                Professional Field
              </label>
              <select
                id="reg-field"
                value={professionalField}
                onChange={(e) => setProfessionalField(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {JOB_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="reg-education"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Education Level
              </label>
              <select
                id="reg-education"
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {EDUCATION_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="reg-experience"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Years of Experience
              </label>
              <input
                id="reg-experience"
                type="number"
                min={0}
                max={60}
                required
                value={yearsExperience}
                onChange={(e) => setYearsExperience(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="reg-skills"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Professional Skills (comma-separated)
              </label>
              <input
                id="reg-skills"
                type="text"
                required
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                placeholder="e.g., TypeScript, SQL, Project Management"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg transition-colors"
          >
            {submitting ? 'Creating Profile...' : 'Create Your Profile'}
          </button>
        </form>

        <p className="text-sm text-slate-600 mt-6 pt-5 border-t border-slate-200">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#1D4ED8] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};
