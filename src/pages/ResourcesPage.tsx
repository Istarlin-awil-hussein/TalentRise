import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Clock, Search, X } from 'lucide-react';
import { useApp } from '../context/AuthContext';
import { RESOURCE_CATEGORIES } from '../data/seedData';
import { ResourceArticle } from '../types';

export const ResourcesPage: React.FC = () => {
  const { resources } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<ResourceArticle | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return resources.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [resources, searchQuery, selectedCategory]);

  return (
    <div className="bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
            Learning &amp; Resource Centre
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F]">
            Practical Career, Credential &amp; Financial Guides
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
            Original educational articles covering CV translation, structured interviews, credential
            recognition frameworks, remote async teamwork, and cross-border invoicing.
          </p>

          <div className="pt-2 grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-6 relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides by topic or keyword..."
                aria-label="Search learning resources"
                className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                selectedCategory === 'All'
                  ? 'bg-[#0F2544] text-white border-[#0F2544]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
            >
              All Categories ({resources.length})
            </button>
            {RESOURCE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#0F2544] text-white border-[#0F2544]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto mb-2" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#0A192F]">
              No matching resources found
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Try selecting a different category or clearing your search query.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-[#1D4ED8]">{article.category}</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {article.readingTime}
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#0A192F] leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {article.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="text-sm font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Read more
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#1D4ED8]">
                  {activeArticle.category} · {activeArticle.readingTime}
                </div>
                <h2
                  id="resource-modal-title"
                  className="font-display text-2xl font-bold text-[#0A192F] mt-1"
                >
                  {activeArticle.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {activeArticle.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {activeArticle.keyTakeaways.length > 0 && (
              <div className="bg-slate-50 rounded-lg border border-slate-200 p-5 space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Key Actionable Takeaways
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {activeArticle.keyTakeaways.map((takeaway, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-teal-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
