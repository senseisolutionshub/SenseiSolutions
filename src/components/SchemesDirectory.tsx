import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { LOAN_SCHEMES_DATA, LoanScheme } from '../data/servicesData';
import { CATEGORY_SEO } from '../data/seoData';
import { applyCategorySeo, applySeoMetadata, getCanonicalOrigin } from '../utils/seoManager';
import {
  Landmark,
  Calculator,
  ArrowRight,
  CheckCircle2,
  Search,
  Building2,
  MapPin,
  FileText,
  X,
  ChevronDown,
} from 'lucide-react';

interface SchemesDirectoryProps {
  onSimulateScheme: (calculatorId: NonNullable<LoanScheme['calculatorId']>) => void;
  onInquireScheme: (scheme: LoanScheme) => void;
}

export const SchemesDirectory: React.FC<SchemesDirectoryProps> = ({
  onSimulateScheme,
  onInquireScheme,
}) => {
  const [isDirectoryOpen, setIsDirectoryOpen] = useState(false);
  const [levelFilter, setLevelFilter] = useState<'all' | 'tamilnadu' | 'central'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSchemeId, setExpandedSchemeId] = useState<string | null>(null);
  const [activeScheme, setActiveScheme] = useState<LoanScheme | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedScheme = params.get('scheme');
    if (sharedScheme) {
      const matched = LOAN_SCHEMES_DATA.find((s) => s.id === sharedScheme);
      if (matched) {
        setActiveScheme(matched);
      }
    }
  }, []);

  useEffect(() => {
    if (!activeScheme) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    applySeoMetadata({
      title: `${activeScheme.acronym} (${activeScheme.maxSubsidy}) | Sensei Solutions`,
      description: activeScheme.metaDescription,
      keywords: [activeScheme.acronym, activeScheme.fullName, ...activeScheme.sectors, 'Sensei Solutions'],
      canonicalUrl: `${getCanonicalOrigin()}/?scheme=${encodeURIComponent(activeScheme.id)}#loan-schemes`,
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseScheme();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeScheme]);

  const handleCloseScheme = () => {
    setActiveScheme(null);
    applySeoMetadata();
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('scheme')) {
        url.searchParams.delete('scheme');
        window.history.replaceState({}, '', url.toString());
      }
    }
  };

  const filteredSchemes = LOAN_SCHEMES_DATA.filter((scheme) => {
    const matchesLevel = levelFilter === 'all' || scheme.level === levelFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      scheme.acronym.toLowerCase().includes(q) ||
      scheme.fullName.toLowerCase().includes(q) ||
      scheme.summary.toLowerCase().includes(q) ||
      scheme.targetGroup.toLowerCase().includes(q) ||
      scheme.sectors.some((s) => s.toLowerCase().includes(q));
    return matchesLevel && matchesQuery;
  });

  const centralCount = LOAN_SCHEMES_DATA.filter((s) => s.level === 'central').length;
  const tnCount = LOAN_SCHEMES_DATA.filter((s) => s.level === 'tamilnadu').length;

  const flagshipIds = ['pmfme', 'pmegp', 'needs', 'aabcs'];
  const flagshipSchemes = LOAN_SCHEMES_DATA.filter((s) => flagshipIds.includes(s.id));

  const handleFilterClick = (level: 'all' | 'tamilnadu' | 'central') => {
    setLevelFilter(level);
    setIsDirectoryOpen(true);
  };

  return (
    <section
      id="loan-schemes"
      className="py-8 sm:py-10 bg-white/80 backdrop-blur-md border-b border-emerald-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        {/* Compact Section Header + Toggle Bar */}
        <div className="bg-slate-50/80 border border-emerald-200/80 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-100/80 px-2.5 py-1 rounded border border-emerald-200">
                <Landmark className="w-3.5 h-3.5 text-emerald-700" />
                <span>Dedicated Subsidised Loan Desk · Central & Tamil Nadu Govt</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mt-2.5">
                Subsidised Government Loan Schemes ({LOAN_SCHEMES_DATA.length} Programs)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {CATEGORY_SEO.schemes.metaDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => handleFilterClick('tamilnadu')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  isDirectoryOpen && levelFilter === 'tamilnadu'
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>TN State ({tnCount})</span>
              </button>

              <button
                type="button"
                onClick={() => handleFilterClick('central')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  isDirectoryOpen && levelFilter === 'central'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                <Building2 className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                <span>Central Govt ({centralCount})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = !isDirectoryOpen;
                  setIsDirectoryOpen(next);
                  if (next) {
                    applyCategorySeo('schemes');
                  } else {
                    applySeoMetadata();
                  }
                }}
                aria-expanded={isDirectoryOpen}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer shadow-xs"
              >
                <span>{isDirectoryOpen ? 'Collapse Schemes' : `Browse All ${LOAN_SCHEMES_DATA.length} Schemes`}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isDirectoryOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Always-visible Compact Flagship Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
            {flagshipSchemes.map((scheme) => (
              <div
                key={scheme.id}
                onClick={() => setActiveScheme(scheme)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveScheme(scheme);
                  }
                }}
                className="bg-white hover:bg-emerald-50/40 rounded-xl border border-slate-200 hover:border-emerald-400 p-3 transition-all cursor-pointer flex flex-col justify-between gap-1.5"
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-xs font-extrabold text-slate-900">{scheme.acronym}</span>
                  <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/70 px-1.5 py-0.5 rounded">
                    {scheme.maxSubsidy}
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-emerald-700 line-clamp-1">
                  {scheme.subsidyHeadline}
                </div>
                <div className="text-[10px] text-slate-500 flex items-center justify-between">
                  <span>{scheme.level === 'tamilnadu' ? 'Tamil Nadu Govt' : 'Central Govt'}</span>
                  <span className="text-emerald-700 font-semibold">View details →</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Collapsible Directory Body */}
        {isDirectoryOpen && (
          <div className="space-y-4 pt-1">
            {/* Search & Level Filter Strip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 overflow-x-auto max-w-full self-start">
                <button
                  type="button"
                  onClick={() => setLevelFilter('all')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    levelFilter === 'all'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All ({LOAN_SCHEMES_DATA.length})
                </button>
                <button
                  type="button"
                  onClick={() => setLevelFilter('tamilnadu')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    levelFilter === 'tamilnadu'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Tamil Nadu ({tnCount})
                </button>
                <button
                  type="button"
                  onClick={() => setLevelFilter('central')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    levelFilter === 'central'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Central Govt ({centralCount})
                </button>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter PMFME, PMEGP, NEEDS, AABCS..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Compact Collapsible Accordion List */}
            {filteredSchemes.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-xl border border-slate-200">
                <p className="text-xs font-medium text-slate-700">No schemes match "{searchQuery}".</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setLevelFilter('all');
                  }}
                  className="mt-2 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredSchemes.map((scheme) => {
                  const isRowOpen = expandedSchemeId === scheme.id;
                  return (
                    <div
                      key={scheme.id}
                      className="bg-white rounded-xl border border-slate-200 hover:border-emerald-300 transition-colors overflow-hidden"
                    >
                      <div className="p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setExpandedSchemeId(isRowOpen ? null : scheme.id)}
                          className="flex-1 text-left flex items-start sm:items-center gap-3 cursor-pointer min-w-0"
                        >
                          <ChevronDown
                            className={`w-4 h-4 text-slate-400 shrink-0 mt-0.5 sm:mt-0 transition-transform duration-200 ${
                              isRowOpen ? 'rotate-180 text-emerald-600' : ''
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-extrabold text-slate-900">
                                {scheme.acronym}
                              </span>
                              <span
                                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                                  scheme.level === 'tamilnadu'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-slate-900 text-white'
                                }`}
                              >
                                {scheme.level === 'tamilnadu' ? 'TN State' : 'Central'}
                              </span>
                              <span className="text-[11px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/70">
                                {scheme.maxSubsidy}
                              </span>
                              <span className="text-xs font-semibold text-emerald-700">
                                {scheme.subsidyHeadline}
                              </span>
                            </div>
                            <div className="text-xs text-slate-600 truncate mt-0.5">
                              {scheme.fullName} · {scheme.projectCostRange}
                            </div>
                          </div>
                        </button>

                        <div className="flex items-center gap-2 pl-7 md:pl-0 shrink-0">
                          <button
                            type="button"
                            onClick={() => setActiveScheme(scheme)}
                            className="px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:text-emerald-800 bg-slate-50 hover:bg-emerald-50 border border-slate-200 rounded-md cursor-pointer"
                          >
                            Docs & Eligibility
                          </button>
                          {scheme.calculatorId && (
                            <button
                              type="button"
                              onClick={() => onSimulateScheme(scheme.calculatorId!)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800 bg-emerald-100/80 hover:bg-emerald-200/80 rounded-md transition-colors cursor-pointer"
                            >
                              <Calculator className="w-3 h-3" />
                              <span>Calculate</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onInquireScheme(scheme)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
                          >
                            <span>Apply</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {isRowOpen && (
                        <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-slate-100 bg-slate-50/70 space-y-3 text-xs">
                          <p className="text-slate-700 leading-relaxed">{scheme.summary}</p>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-white p-3 rounded-lg border border-slate-200/80">
                            <div>
                              <span className="text-[11px] text-slate-500 block">Project Cost Range</span>
                              <span className="font-semibold text-slate-900">{scheme.projectCostRange}</span>
                            </div>
                            <div>
                              <span className="text-[11px] text-slate-500 block">Interest / Benefit</span>
                              <span className="font-semibold text-slate-900">{scheme.interestBenefit}</span>
                            </div>
                            <div>
                              <span className="text-[11px] text-slate-500 block">Promoter Margin</span>
                              <span className="font-semibold text-slate-900">{scheme.promoterMargin}</span>
                            </div>
                          </div>
                          <div className="text-[11px] text-slate-600">
                            <strong className="text-slate-800">Eligible:</strong> {scheme.targetGroup}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Scheme Detail Modal rendered via Portal to center in active viewport */}
      {activeScheme &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                handleCloseScheme();
              }
            }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      activeScheme.level === 'tamilnadu'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-900 text-white'
                    }`}
                  >
                    {activeScheme.level === 'tamilnadu' ? 'Tamil Nadu State Scheme' : 'Indian Central Govt Scheme'}
                  </span>
                  <span className="text-xs font-mono font-semibold text-emerald-700">
                    {activeScheme.maxSubsidy}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {activeScheme.acronym} — {activeScheme.fullName}
                </h3>
                <p className="text-xs text-slate-500 mt-1">{activeScheme.authority}</p>
              </div>
              <button
                type="button"
                onClick={handleCloseScheme}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
                aria-label="Close scheme modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{activeScheme.summary}</p>

            {/* Key Parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
              <div>
                <span className="text-slate-500 block">Subsidy / Grant Structure</span>
                <span className="font-bold text-emerald-700">{activeScheme.subsidyHeadline}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Project Cost Ceiling</span>
                <span className="font-bold text-slate-900">{activeScheme.projectCostRange}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Interest / Collateral Benefit</span>
                <span className="font-semibold text-slate-900">{activeScheme.interestBenefit}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Promoter Contribution</span>
                <span className="font-semibold text-slate-900">{activeScheme.promoterMargin}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Eligible Applicants
              </div>
              <p className="text-xs text-slate-700 bg-white p-3 rounded-lg border border-slate-200">
                {activeScheme.targetGroup}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 uppercase tracking-wider">
                <FileText className="w-3.5 h-3.5 text-emerald-600" />
                <span>Documents Required for DPR & Portal Filing</span>
              </div>
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4">
                <ul className="space-y-2 text-xs text-slate-700">
                  {activeScheme.keyDocs.map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100">
              {activeScheme.calculatorId && (
                <button
                  type="button"
                  onClick={() => {
                    const calcId = activeScheme.calculatorId!;
                    handleCloseScheme();
                    onSimulateScheme(calcId);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 rounded-lg cursor-pointer flex items-center gap-1.5"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Calculate Subsidy</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const s = activeScheme;
                  handleCloseScheme();
                  onInquireScheme(s);
                }}
                className="px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>Apply & Request DPR</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};
