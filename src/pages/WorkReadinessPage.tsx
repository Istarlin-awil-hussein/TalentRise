import React, { useState } from 'react';
import {
  AlertTriangle,
  Banknote,
  CheckSquare,
  FileText,
  Globe,
  Scale,
  Square,
} from 'lucide-react';
import { useApp } from '../context/AuthContext';
import { READINESS_COUNTRY_GUIDES } from '../data/seedData';

const COUNTRY_KEYS = Object.keys(READINESS_COUNTRY_GUIDES);

export const WorkReadinessPage: React.FC = () => {
  const { user, updateProfile } = useApp();
  const [selectedCountry, setSelectedCountry] = useState<string>(
    user?.preferredReadinessCountry && READINESS_COUNTRY_GUIDES[user.preferredReadinessCountry]
      ? user.preferredReadinessCountry
      : 'Germany'
  );
  const [guestChecklist, setGuestChecklist] = useState<Record<string, boolean>>({});

  const guide = READINESS_COUNTRY_GUIDES[selectedCountry] || READINESS_COUNTRY_GUIDES['Germany'];

  const isCompleted = (itemId: string): boolean => {
    if (user) {
      return Boolean(user.readinessChecklist[itemId]);
    }
    return Boolean(guestChecklist[itemId]);
  };

  const toggleItem = async (itemId: string) => {
    if (user) {
      await updateProfile({
        ...user,
        preferredReadinessCountry: selectedCountry,
        readinessChecklist: {
          ...user.readinessChecklist,
          [itemId]: !user.readinessChecklist[itemId],
        },
      });
    } else {
      setGuestChecklist((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
    }
  };

  const completedCount = guide.checklist.filter((item) => isCompleted(item.id)).length;
  const progressPct = Math.round((completedCount / guide.checklist.length) * 100);

  const handleSelectCountry = async (country: string) => {
    setSelectedCountry(country);
    if (user) {
      await updateProfile({ ...user, preferredReadinessCountry: country });
    }
  };

  return (
    <div className="bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
            Track 02 · Work &amp; Financial Readiness
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F]">
            Contract Literacy, Compliance &amp; Financial Onboarding
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
            Educational guides covering work authorization awareness, employment documentation,
            contracts, invoicing, payment readiness, banking access, and remote employment.
          </p>

          <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
            <span>
              <strong>Educational Disclaimer:</strong> Information provided here is strictly
              educational. TalentBridge does not provide legal advice, tax counsel, or employment
              authorization. Always confirm individual eligibility with official public authorities
              or accredited legal aid organizations.
            </span>
          </div>

          {/* Country Selector */}
          <div className="pt-2">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Select Country / Context Guide:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {COUNTRY_KEYS.map((country) => (
                <button
                  key={country}
                  type="button"
                  onClick={() => handleSelectCountry(country)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                    selectedCountry === country
                      ? 'bg-[#0F2544] text-white border-[#0F2544]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {country}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Country Guide Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-6">
            <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#1D4ED8]">
                <Scale className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#0A192F]">
                  Work Authorization &amp; Documentation ({guide.country})
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{guide.overview}</p>
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
                {guide.workAuthorizationNote}
              </div>
            </section>

            <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              <div className="flex items-center gap-2 text-teal-700">
                <FileText className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#0A192F]">
                  Understanding Employment Contracts &amp; Compliance
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {guide.contractEssentials.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#1D4ED8] font-semibold mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#1D4ED8]">
                <Banknote className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#0A192F]">
                  Banking Access, Invoicing &amp; Payment Readiness
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {guide.bankingAndInvoicing.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-teal-700 font-semibold mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Interactive Readiness Checklist */}
          <div className="lg:col-span-5">
            <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-5 sticky top-24">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-[#0A192F]">
                    Interactive Readiness Checklist
                  </h2>
                  <span className="font-mono text-sm font-bold text-teal-700 tabular-nums">
                    {progressPct}%
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {completedCount} of {guide.checklist.length} steps completed for {guide.country}
                </p>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mt-3">
                  <div
                    className="h-full bg-teal-600 rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                {guide.checklist.map((item) => {
                  const checked = isCompleted(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className={`w-full text-left p-4 rounded-lg border transition-colors flex items-start gap-3 ${
                        checked
                          ? 'bg-teal-50/60 border-teal-200'
                          : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div>
                        <div className="text-[11px] font-mono text-[#1D4ED8]">{item.topic}</div>
                        <div
                          className={`text-sm font-semibold mt-0.5 ${
                            checked ? 'text-teal-900 line-through' : 'text-[#0A192F]'
                          }`}
                        >
                          {item.title}
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{item.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
