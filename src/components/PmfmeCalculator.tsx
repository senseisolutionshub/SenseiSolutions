import React, { useState, useId, useEffect } from 'react';
import { Calculator, ArrowRight, CheckCircle2, MessageSquare, HelpCircle, ChevronDown } from 'lucide-react';

export type CalculatorSchemeId = 'pmfme' | 'pmegp' | 'needs' | 'aabcs' | 'uyegp' | 'tn_msme';

interface PmfmeCalculatorProps {
  selectedSchemeId?: CalculatorSchemeId;
  openTrigger?: number;
  onSelectProjectForConsultation: (details: {
    schemeName: string;
    machineryCost: number;
    civilCost: number;
    totalProjectCost: number;
    subsidyAmount: number;
    bankLoan: number;
    category: string;
  }) => void;
}

interface SchemeConfig {
  id: CalculatorSchemeId;
  shortLabel: string;
  fullTitle: string;
  authority: string;
  maxCapex: number;
  minCapex: number;
  defaultMachinery: number;
  defaultCivil: number;
  defaultUtilities: number;
  interestSubventionPct: number;
  ruleSummary: string;
  bankNote: string;
}

const SCHEME_CONFIGS: Record<CalculatorSchemeId, SchemeConfig> = {
  pmfme: {
    id: 'pmfme',
    shortLabel: 'PMFME (Central)',
    fullTitle: 'PMFME 35% Food Processing Subsidy',
    authority: 'MoFPI · Govt. of India',
    minCapex: 200000,
    maxCapex: 4000000,
    defaultMachinery: 1500000,
    defaultCivil: 500000,
    defaultUtilities: 200000,
    interestSubventionPct: 0,
    ruleSummary:
      'Under PMFME, 35% of eligible capital expenditure is funded via credit-linked capital subsidy, capped at ₹10,00,000 per micro food processing unit. Minimum promoter margin is 10%.',
    bankNote: 'Subsidy credited by MoFPI to bank Subsidy Reserve Fund upon project implementation.',
  },
  pmegp: {
    id: 'pmegp',
    shortLabel: 'PMEGP (Central)',
    fullTitle: 'PMEGP Margin Money Subsidy (15%–35%)',
    authority: 'KVIC / DIC · Ministry of MSME',
    minCapex: 200000,
    maxCapex: 5000000,
    defaultMachinery: 1800000,
    defaultCivil: 400000,
    defaultUtilities: 300000,
    interestSubventionPct: 0,
    ruleSummary:
      'PMEGP offers 35% subsidy (Rural Special), 25% (Rural General / Urban Special), or 15% (Urban General). Project cost ceiling is ₹50 Lakhs (Manufacturing) and ₹20 Lakhs (Service). Margin: 10% General / 5% Special.',
    bankNote: 'Margin money subsidy locked in bank TDR for 3 years before adjustment against term loan.',
  },
  needs: {
    id: 'needs',
    shortLabel: 'NEEDS (Tamil Nadu)',
    fullTitle: 'TN NEEDS (25% Subsidy + 3% Interest Subvention)',
    authority: 'MSME Dept · Govt. of Tamil Nadu (DIC / TIIC)',
    minCapex: 1000000,
    maxCapex: 50000000,
    defaultMachinery: 3500000,
    defaultCivil: 1000000,
    defaultUtilities: 500000,
    interestSubventionPct: 3,
    ruleSummary:
      'NEEDS provides 25% capital subsidy on project cost (capped at ₹75 Lakhs) plus 3% back-ended interest subvention for first-generation educated entrepreneurs in Tamil Nadu (Project cost ₹10L to ₹5 Cr).',
    bankNote: 'Includes 25% TN Govt capital subsidy + 3% annual interest subvention through TIIC/Banks.',
  },
  aabcs: {
    id: 'aabcs',
    shortLabel: 'AABCS (Tamil Nadu)',
    fullTitle: 'Annal Ambedkar Business Champions Scheme (35% + 6% Int.)',
    authority: 'MSME Dept · Govt. of Tamil Nadu (SC/ST Flagship)',
    minCapex: 500000,
    maxCapex: 50000000,
    defaultMachinery: 4000000,
    defaultCivil: 1000000,
    defaultUtilities: 500000,
    interestSubventionPct: 6,
    ruleSummary:
      'AABCS empowers SC/ST entrepreneurs in Tamil Nadu with 35% capital subsidy (capped up to ₹1.50 Crore) and 6% interest subvention on bank term loans with minimal/zero promoter margin burden.',
    bankNote: 'Includes 35% Capital Subsidy (up to ₹1.50 Cr) + 6% Interest Subvention reducing effective EMI.',
  },
  uyegp: {
    id: 'uyegp',
    shortLabel: 'UYEGP (Tamil Nadu)',
    fullTitle: 'TN UYEGP (25% State Capital Subsidy)',
    authority: 'DIC · Govt. of Tamil Nadu',
    minCapex: 100000,
    maxCapex: 1500000,
    defaultMachinery: 700000,
    defaultCivil: 200000,
    defaultUtilities: 100000,
    interestSubventionPct: 0,
    ruleSummary:
      'UYEGP supports unemployed youth in Tamil Nadu with 25% State Government subsidy (max ₹3.75 Lakhs) for manufacturing projects up to ₹15 Lakhs and service/business units up to ₹5 Lakhs.',
    bankNote: '25% TN State capital subsidy released via District Industries Centre (DIC) to financing bank.',
  },
  tn_msme: {
    id: 'tn_msme',
    shortLabel: 'TN MSME 25% Capex',
    fullTitle: 'TN MSME 25% Plant & Machinery Capital Subsidy',
    authority: 'TANSIDCO / Industries & Commerce · Govt. of TN',
    minCapex: 500000,
    maxCapex: 60000000,
    defaultMachinery: 5000000,
    defaultCivil: 1000000,
    defaultUtilities: 500000,
    interestSubventionPct: 5,
    ruleSummary:
      'Tamil Nadu MSME Policy grants 25% capital subsidy on eligible Plant & Machinery (up to ₹1.50 Crore), 20% LTPT power tariff rebate for 36 months, and up to 5% interest subsidy for thrust sectors.',
    bankNote: '25% subsidy calculated on eligible Plant & Machinery + utilities; plus 20% LTPT electricity rebate.',
  },
};

const SECTORS_BY_SCHEME: Record<CalculatorSchemeId, string[]> = {
  pmfme: [
    'Spices, Masala & Seasonings',
    'Edible Oil Extraction & Processing',
    'Bakery, Confectionery & Biscuits',
    'Dairy, Ghee & Milk Products',
    'Flour, Rice & Grain Milling',
    'Snacks, Namkeen & Savories',
    'Fruits, Vegetables & Dehydration',
    'Pickles, Sauces & Beverages',
  ],
  pmegp: [
    'Food & Agro Processing Manufacturing',
    'Engineering, Fabrication & CNC Workshop',
    'Textiles, Garments & Apparels',
    'Packaging, Corrugated Boxes & Paper Cups',
    'Construction Materials & Fly-Ash Bricks',
    'Service Center / Printing / Diagnostics',
  ],
  needs: [
    'Automated Food & Cold Chain Unit',
    'Plastic / Biodegradable Packaging & Printing',
    'Precision Engineering & Auto Components',
    'Textile Spinning / Technical Textiles',
    'Solar, EV & Electronics Assembly',
    'Eligible Healthcare / Logistics Services',
  ],
  aabcs: [
    'Manufacturing & Industrial Production',
    'Food Processing & Cold Storage',
    'Printing, Packaging & Paper Products',
    'Logistics, Transport & Commercial Services',
    'Engineering & Fabrication Unit',
  ],
  uyegp: [
    'Small Food / Bakery / Spice Unit',
    'Tailoring, Garments & Boutique',
    'Printing, Xerox & Digital Studio',
    'Two-Wheeler / Auto Service Workshop',
    'Retail / Micro Trading Enterprise',
  ],
  tn_msme: [
    'Thrust Sector Manufacturing (Food / EV / Pharma)',
    'Machinery & Auto Component Manufacturing',
    'Textiles & Apparel Processing',
    'Plastics, Rubber & Packaging Industry',
    'General Micro / Small Manufacturing Unit',
  ],
};

export const PmfmeCalculator: React.FC<PmfmeCalculatorProps> = ({
  selectedSchemeId,
  openTrigger = 0,
  onSelectProjectForConsultation,
}) => {
  const machineryInputId = useId();
  const civilInputId = useId();
  const utilitiesInputId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const [schemeId, setSchemeId] = useState<CalculatorSchemeId>(selectedSchemeId || 'pmfme');
  const [category, setCategory] = useState<string>(SECTORS_BY_SCHEME.pmfme[0]);
  const [machineryCost, setMachineryCost] = useState<number>(1500000);
  const [civilCost, setCivilCost] = useState<number>(500000);
  const [utilitiesCost, setUtilitiesCost] = useState<number>(200000);

  // PMEGP / NEEDS / UYEGP specific modifiers
  const [applicantCategory, setApplicantCategory] = useState<'general' | 'special'>('general');
  const [locationType, setLocationType] = useState<'urban' | 'rural'>('rural');
  const [pmegpSectorType, setPmegpSectorType] = useState<'manufacturing' | 'service'>('manufacturing');

  const applySchemeDefaults = (id: CalculatorSchemeId) => {
    const cfg = SCHEME_CONFIGS[id];
    setSchemeId(id);
    setCategory(SECTORS_BY_SCHEME[id][0]);
    setMachineryCost(cfg.defaultMachinery);
    setCivilCost(cfg.defaultCivil);
    setUtilitiesCost(cfg.defaultUtilities);
  };

  useEffect(() => {
    if (selectedSchemeId && selectedSchemeId !== schemeId) {
      applySchemeDefaults(selectedSchemeId);
    }
  }, [selectedSchemeId]);

  useEffect(() => {
    if (openTrigger > 0) {
      setIsOpen(true);
    }
  }, [openTrigger]);

  const activeConfig = SCHEME_CONFIGS[schemeId];
  const rawProjectCost = machineryCost + civilCost + utilitiesCost;

  // Scheme-specific calculation engine
  let eligibleCapex = rawProjectCost;
  let subsidyRate = 0.35;
  let maxSubsidyCap = 1000000;
  let promoterMarginRate = 0.1;

  if (schemeId === 'pmfme') {
    subsidyRate = 0.35;
    maxSubsidyCap = 1000000; // ₹10L
    promoterMarginRate = 0.1;
  } else if (schemeId === 'pmegp') {
    const cap = pmegpSectorType === 'manufacturing' ? 5000000 : 2000000;
    eligibleCapex = Math.min(rawProjectCost, cap);
    if (locationType === 'rural' && applicantCategory === 'special') {
      subsidyRate = 0.35;
    } else if (
      (locationType === 'rural' && applicantCategory === 'general') ||
      (locationType === 'urban' && applicantCategory === 'special')
    ) {
      subsidyRate = 0.25;
    } else {
      subsidyRate = 0.15;
    }
    maxSubsidyCap = Math.round(cap * subsidyRate);
    promoterMarginRate = applicantCategory === 'special' ? 0.05 : 0.1;
  } else if (schemeId === 'needs') {
    eligibleCapex = Math.min(rawProjectCost, 50000000);
    subsidyRate = 0.25;
    maxSubsidyCap = 7500000; // ₹75L
    promoterMarginRate = applicantCategory === 'special' ? 0.05 : 0.1;
  } else if (schemeId === 'aabcs') {
    subsidyRate = 0.35;
    maxSubsidyCap = 15000000; // ₹1.50 Cr
    promoterMarginRate = 0.05;
  } else if (schemeId === 'uyegp') {
    const cap = pmegpSectorType === 'manufacturing' ? 1500000 : 500000;
    eligibleCapex = Math.min(rawProjectCost, cap);
    subsidyRate = 0.25;
    maxSubsidyCap = Math.round(cap * 0.25); // ₹3.75L Mfg / ₹1.25L Service
    promoterMarginRate = applicantCategory === 'special' ? 0.05 : 0.1;
  } else if (schemeId === 'tn_msme') {
    // 25% on Plant & Machinery + Utilities
    eligibleCapex = machineryCost + utilitiesCost;
    subsidyRate = 0.25;
    maxSubsidyCap = 15000000; // ₹1.50 Cr
    promoterMarginRate = 0.15;
  }

  const rawSubsidy = Math.round(eligibleCapex * subsidyRate);
  const subsidyAmount = Math.min(rawSubsidy, maxSubsidyCap);
  const isCapped = rawSubsidy > maxSubsidyCap;

  const promoterContribution = Math.round(rawProjectCost * promoterMarginRate);
  const bankLoan = Math.max(0, rawProjectCost - promoterContribution - subsidyAmount);

  // Effective interest rate with TN subvention (base 9.5% minus subvention)
  const baseRate = 0.095;
  const effectiveRate = Math.max(0.035, baseRate - activeConfig.interestSubventionPct / 100);
  const monthlyRate = effectiveRate / 12;
  const tenureMonths = 84;
  const emiEstimate =
    bankLoan > 0
      ? Math.round(
          (bankLoan * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
            (Math.pow(1 + monthlyRate, tenureMonths) - 1)
        )
      : 0;

  const sliderMaxMachinery =
    schemeId === 'uyegp' ? 1500000 : schemeId === 'pmfme' || schemeId === 'pmegp' ? 4500000 : 25000000;
  const sliderStepMachinery = sliderMaxMachinery > 5000000 ? 250000 : 50000;

  const sliderMaxCivil =
    schemeId === 'uyegp' ? 500000 : schemeId === 'pmfme' || schemeId === 'pmegp' ? 2000000 : 10000000;
  const sliderStepCivil = sliderMaxCivil > 3000000 ? 100000 : 50000;

  const formatINR = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleConsultation = () => {
    onSelectProjectForConsultation({
      schemeName: activeConfig.fullTitle,
      machineryCost,
      civilCost,
      totalProjectCost: rawProjectCost,
      subsidyAmount,
      bankLoan,
      category,
    });
  };

  const handleDirectWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Sensei Solutions! I calculated my loan & subsidy estimate under *${activeConfig.shortLabel}*:\n- Sector: ${category}\n- Total Project Cost: ${formatINR(
        rawProjectCost
      )}\n- Plant & Machinery: ${formatINR(machineryCost)}\n- Estimated Subsidy (${Math.round(
        subsidyRate * 100
      )}%): ${formatINR(subsidyAmount)}\n- Promoter Margin: ${formatINR(
        promoterContribution
      )}\n- Bank Term Loan: ${formatINR(
        bankLoan
      )}\n\nPlease assist me with DPR preparation and scheme portal submission.`
    );
    window.open(`https://wa.me/918248433141?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="pmfme-calculator"
      className="py-8 sm:py-10 bg-emerald-50/75 backdrop-blur-md border-b border-emerald-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Compact Section Header & Collapsible Trigger */}
        <div className="bg-white/95 border border-emerald-200/80 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900 bg-emerald-100/90 px-2.5 py-1 rounded border border-emerald-300/70">
              <Calculator className="w-3.5 h-3.5 text-emerald-700" />
              <span>Central & Tamil Nadu Scheme Simulator</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mt-2.5">
              Multi-Scheme Loan & Subsidy Calculator
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Simulate capital grant, promoter margin, and monthly EMI across{' '}
              <strong className="text-slate-800">PMFME, PMEGP, NEEDS, AABCS, UYEGP & TN MSME</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {!isOpen &&
              (['pmfme', 'pmegp', 'needs', 'aabcs'] as CalculatorSchemeId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    applySchemeDefaults(id);
                    setIsOpen(true);
                  }}
                  className="px-2.5 py-2 text-xs font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors cursor-pointer"
                >
                  {SCHEME_CONFIGS[id].shortLabel.split(' ')[0]}
                </button>
              ))}

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              <Calculator className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isOpen ? 'Collapse Calculator' : 'Open Loan Calculator'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="space-y-6">
            {/* Scheme Selector Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap gap-2">
              {(Object.keys(SCHEME_CONFIGS) as CalculatorSchemeId[]).map((id) => {
                const cfg = SCHEME_CONFIGS[id];
                const isSelected = schemeId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => applySchemeDefaults(id)}
                    className={`px-3.5 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-500 hover:text-emerald-800'
                    }`}
                  >
                    {cfg.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Calculator Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <div className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider">
                  {activeConfig.authority}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {activeConfig.fullTitle}
                </h3>
              </div>
              {activeConfig.interestSubventionPct > 0 && (
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded">
                  +{activeConfig.interestSubventionPct}% Interest Subvention
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor="scheme-sector-select"
                className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wider"
              >
                1. Select Industry / Business Sub-Sector
              </label>
              <select
                id="scheme-sector-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-sm rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                {SECTORS_BY_SCHEME[schemeId].map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Scheme-specific modifiers */}
            {(schemeId === 'pmegp' || schemeId === 'needs' || schemeId === 'uyegp') && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wider">
                    2. Applicant Category
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setApplicantCategory('general')}
                      className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                        applicantCategory === 'general'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      General (10% Margin)
                    </button>
                    <button
                      type="button"
                      onClick={() => setApplicantCategory('special')}
                      className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                        applicantCategory === 'special'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Women / SC / ST / OBC
                    </button>
                  </div>
                </div>

                {schemeId === 'pmegp' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wider">
                      3. Unit Location
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setLocationType('rural')}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          locationType === 'rural'
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        Rural (25%–35%)
                      </button>
                      <button
                        type="button"
                        onClick={() => setLocationType('urban')}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          locationType === 'urban'
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        Urban (15%–25%)
                      </button>
                    </div>
                  </div>
                )}

                {(schemeId === 'pmegp' || schemeId === 'uyegp') && (
                  <div className={schemeId === 'uyegp' ? '' : 'sm:col-span-2'}>
                    <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wider">
                      Enterprise Activity Type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPmegpSectorType('manufacturing')}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          pmegpSectorType === 'manufacturing'
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        Manufacturing (Max {schemeId === 'pmegp' ? '₹50L' : '₹15L'})
                      </button>
                      <button
                        type="button"
                        onClick={() => setPmegpSectorType('service')}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          pmegpSectorType === 'service'
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        Service / Trade (Max {schemeId === 'pmegp' ? '₹20L' : '₹5L'})
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Plant & Machinery Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <label htmlFor={machineryInputId} className="font-semibold text-slate-700">
                  Plant & Machinery Cost
                </label>
                <span className="font-mono font-bold text-slate-900 text-base">
                  {formatINR(machineryCost)}
                </span>
              </div>
              <input
                id={machineryInputId}
                type="range"
                min={100000}
                max={sliderMaxMachinery}
                step={sliderStepMachinery}
                value={Math.min(machineryCost, sliderMaxMachinery)}
                onChange={(e) => setMachineryCost(Number(e.target.value))}
                className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-600 font-mono">
                <span>₹1,00,000</span>
                <span>{formatINR(Math.round(sliderMaxMachinery / 2))}</span>
                <span>{formatINR(sliderMaxMachinery)}</span>
              </div>
            </div>

            {/* Technical Civil Works */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <label htmlFor={civilInputId} className="font-semibold text-slate-700">
                  Civil Works / Factory Shed / Interiors
                </label>
                <span className="font-mono font-bold text-slate-900 text-base">
                  {formatINR(civilCost)}
                </span>
              </div>
              <input
                id={civilInputId}
                type="range"
                min={0}
                max={sliderMaxCivil}
                step={sliderStepCivil}
                value={Math.min(civilCost, sliderMaxCivil)}
                onChange={(e) => setCivilCost(Number(e.target.value))}
                className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-600 font-mono">
                <span>₹0 (Rented / Existing)</span>
                <span>{formatINR(Math.round(sliderMaxCivil / 2))}</span>
                <span>{formatINR(sliderMaxCivil)}</span>
              </div>
            </div>

            {/* Electrification & Utilities */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <label htmlFor={utilitiesInputId} className="font-semibold text-slate-700">
                  Electrification, Erection & Working Capital / Utilities
                </label>
                <span className="font-mono font-bold text-slate-900 text-base">
                  {formatINR(utilitiesCost)}
                </span>
              </div>
              <input
                id={utilitiesInputId}
                type="range"
                min={0}
                max={sliderMaxCivil > 2000000 ? 5000000 : 1000000}
                step={25000}
                value={utilitiesCost}
                onChange={(e) => setUtilitiesCost(Number(e.target.value))}
                className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-600 font-mono">
                <span>₹0</span>
                <span>{sliderMaxCivil > 2000000 ? '₹25,00,000' : '₹5,00,000'}</span>
                <span>{sliderMaxCivil > 2000000 ? '₹50,00,000' : '₹10,00,000'}</span>
              </div>
            </div>

            {/* Scheme Rule Explanation Note */}
            <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-600 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                <span>{activeConfig.shortLabel} Statutory Formula</span>
              </div>
              <p>{activeConfig.ruleSummary}</p>
            </div>
          </div>

          {/* Results Summary Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900 text-white rounded-xl p-6 sm:p-7 shadow-lg space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  {activeConfig.shortLabel} Summary
                </span>
                <span className="text-xs text-emerald-400 font-medium truncate max-w-[180px]">
                  {category.split(',')[0]}
                </span>
              </div>

              {/* Total Capex */}
              <div className="space-y-1">
                <div className="text-xs text-slate-400">Total Project Outlay</div>
                <div className="text-3xl font-extrabold text-white font-mono tabular-nums">
                  {formatINR(rawProjectCost)}
                </div>
              </div>

              {/* Subsidy Highlight */}
              <div className="bg-emerald-950/70 border border-emerald-500/30 rounded-lg p-4 space-y-1">
                <div className="flex items-center justify-between text-xs text-emerald-300">
                  <span>Eligible Subsidy ({Math.round(subsidyRate * 100)}%)</span>
                  {isCapped && (
                    <span className="bg-emerald-800/80 text-emerald-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                      Max Cap {formatINR(maxSubsidyCap)}
                    </span>
                  )}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono tabular-nums">
                  {formatINR(subsidyAmount)}
                </div>
                <p className="text-[11px] text-emerald-200/80">{activeConfig.bankNote}</p>
              </div>

              {/* Breakdown */}
              <div className="space-y-3 text-xs border-t border-slate-800 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">
                    Promoter Margin ({Math.round(promoterMarginRate * 100)}%):
                  </span>
                  <span className="text-white font-mono font-semibold">
                    {formatINR(promoterContribution)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Net Bank Term Loan:</span>
                  <span className="text-white font-mono font-semibold">
                    {formatINR(bankLoan)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">
                    Est. Monthly EMI (84 mos @ {(effectiveRate * 100).toFixed(1)}%):
                  </span>
                  <span className="text-white font-mono font-semibold">
                    ~{formatINR(emiEstimate)}/mo
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleConsultation}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold text-slate-900 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Request {activeConfig.shortLabel} DPR & Filing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Send Estimate to WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Quick Guarantees */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>DPR accepted by SBI, Canara Bank, Indian Bank, TIIC & Private Banks</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Complete 5-year CMA, DSCR, Break-Even & P&L financial viability</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>End-to-end DIC, KVIC, MoFPI & MSME TN portal follow-up</span>
              </div>
            </div>
          </div>
        </div>
          </div>
        )}
      </div>
    </section>
  );
};
