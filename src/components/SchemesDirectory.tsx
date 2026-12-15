import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { LOAN_SCHEMES_DATA, LoanScheme } from '../data/servicesData';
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
} from 'lucide-react';

interface SchemesDirectoryProps {
  onSimulateScheme: (calculatorId: NonNullable<LoanScheme['calculatorId']>) => void;
  onInquireScheme: (scheme: LoanScheme) => void;
}

export const SchemesDirectory: React.FC<SchemesDirectoryProps> = ({
  onSimulateScheme,
  onInquireScheme,
}) => {
  const [levelFilter, setLevelFilter] = useState<'all' | 'tamilnadu' | 'central'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeScheme, setActiveScheme] = useState<LoanScheme | null>(null);

  useEffect(() => {
    if (!activeScheme) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveScheme(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeScheme]);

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

  return (
    <section id="loan-schemes" className="py-14 sm:py-20 bg-white/75 backdrop-blur-md border-b border-emerald-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-100/80 px-2.5 py-1 rounded border border-emerald-200">
              <Landmark className="w-3.5 h-3.5 text-emerald-700" />
              <span>Dedicated Subsidised Loan Desk · Central & Tamil Nadu Govt</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-3">
              Subsidised Government Loan Schemes (PMFME, PMEGP, NEEDS, AABCS & More)
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Separate end-to-end subsidised loan advisory covering DPR preparation, portal submission, DIC/TIIC/KVIC approvals, and bank sanctions across all Indian Government and Tamil Nadu State Government schemes.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search PMFME, PMEGP, NEEDS, AABCS..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={() => setLevelFilter('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                levelFilter === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Schemes ({LOAN_SCHEMES_DATA.length})
            </button>
            <button
              type="button"
              onClick={() => setLevelFilter('tamilnadu')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                levelFilter === 'tamilnadu'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Tamil Nadu State ({tnCount})</span>
            </button>
            <button
              type="button"
              onClick={() => setLevelFilter('central')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                levelFilter === 'central'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Indian Central Govt ({centralCount})</span>
            </button>
          </div>

          <div className="text-xs text-slate-500">
            Showing <strong className="text-slate-800">{filteredSchemes.length}</strong> active loan & subsidy programs
          </div>
        </div>

        {/* Schemes Grid */}
        {filteredSchemes.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-200">
            <p className="text-sm font-medium text-slate-700">No schemes match "{searchQuery}".</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setLevelFilter('all');
              }}
              className="mt-3 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchemes.map((scheme) => (
              <div
                key={scheme.id}
                className="bg-slate-50/60 hover:bg-white rounded-xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all p-5 sm:p-6 flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  {/* Top Meta Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded ${
                        scheme.level === 'tamilnadu'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200/80'
                          : 'bg-slate-900 text-white'
                      }`}
                    >
                      {scheme.level === 'tamilnadu' ? 'Tamil Nadu Govt' : 'Central Govt'}
                    </span>
                    <span className="text-[11px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
                      {scheme.maxSubsidy}
                    </span>
                  </div>

                  {/* Title & Authority */}
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                      {scheme.acronym}
                    </h3>
                    <div className="text-xs font-semibold text-slate-700 mt-0.5 line-clamp-2">
                      {scheme.fullName}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      {scheme.authority}
                    </div>
                  </div>

                  {/* Key Highlight Box */}
                  <div className="bg-white rounded-lg border border-slate-200/80 p-3 space-y-1.5 text-xs">
                    <div className="font-bold text-emerald-700">
                      {scheme.subsidyHeadline}
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-600">
                      <span>Project Limit:</span>
                      <span className="font-semibold text-slate-900">{scheme.projectCostRange}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-600">
                      <span>Promoter Margin:</span>
                      <span className="font-semibold text-slate-900">{scheme.promoterMargin}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {scheme.summary}
                  </p>
                </div>

                {/* Card Actions */}
                <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveScheme(scheme)}
                    className="text-xs font-semibold text-slate-700 hover:text-emerald-700 cursor-pointer"
                  >
                    Docs & Eligibility
                  </button>

                  <div className="flex items-center gap-2">
                    {scheme.calculatorId && (
                      <button
                        type="button"
                        onClick={() => onSimulateScheme(scheme.calculatorId!)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800 bg-emerald-100/80 hover:bg-emerald-200/80 rounded-md transition-colors cursor-pointer"
                        title="Calculate subsidy for this scheme"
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
              </div>
            ))}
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
                setActiveScheme(null);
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
                onClick={() => setActiveScheme(null)}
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
                    setActiveScheme(null);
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
                  setActiveScheme(null);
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
