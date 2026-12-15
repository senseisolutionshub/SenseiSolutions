import React, { useState } from 'react';
import { ClipboardCheck, Check, ArrowRight, FileText, CheckCircle2, Copy } from 'lucide-react';

interface LicenseReq {
  name: string;
  category: string;
  status: 'mandatory' | 'strongly-recommended' | 'optional';
  timeline: string;
  desc: string;
}

export const ComplianceChecker: React.FC = () => {
  const [region, setRegion] = useState<'tamilnadu' | 'india'>('tamilnadu');
  const [sector, setSector] = useState<'food' | 'ecommerce' | 'manufacturing' | 'services' | 'export'>('food');
  const [turnover, setTurnover] = useState<'tier1' | 'tier2' | 'tier3' | 'tier4'>('tier2');
  const [copied, setCopied] = useState(false);

  const getRoadmap = (): { licenses: LicenseReq[]; documents: string[] } => {
    const licenses: LicenseReq[] = [];
    const documents: string[] = [
      'Promoter Aadhaar Card & PAN Card',
      'Proof of Business Premises (Electricity bill + Rent Deed / Tax receipt)',
      'Bank Account Proof (Cancelled Cheque / Bank Statement with IFSC)',
      'Passport size photograph of Authorized Signatory',
    ];

    // Udyam MSME logic
    licenses.push({
      name: 'Udyam MSME Registration',
      category: 'Mandatory Foundation',
      status: 'mandatory',
      timeline: '1–2 Days',
      desc: 'Mandatory MSME certificate unlocking Central & Tamil Nadu loan subsidies, priority credit, and 50% trademark rebate.',
    });

    // State & Central Loan Schemes logic
    if (sector === 'food') {
      licenses.push({
        name: 'PMFME Scheme DPR & 35% Capital Subsidy',
        category: 'Central Govt Scheme',
        status: 'strongly-recommended',
        timeline: '10–14 Days',
        desc: '35% credit-linked capital subsidy (max ₹10 Lakhs) on food processing machinery & shed upgradation via MoFPI.',
      });
    }

    if (region === 'tamilnadu') {
      if (turnover === 'tier1' || turnover === 'tier2') {
        licenses.push({
          name: 'TN UYEGP / Kalaignar Kaivinai / TAHDCO Loan',
          category: 'Tamil Nadu Govt Scheme',
          status: 'strongly-recommended',
          timeline: '10–15 Days',
          desc: '25% State Government capital subsidy (up to ₹3.75L under UYEGP) or 30% TAHDCO subsidy for micro enterprises.',
        });
      }
      if (sector === 'manufacturing' || sector === 'food' || sector === 'export' || turnover !== 'tier1') {
        licenses.push({
          name: 'TN NEEDS (25% Subsidy + 3% Int.) / AABCS (35% + 6% Int.)',
          category: 'Tamil Nadu Govt Scheme',
          status: 'strongly-recommended',
          timeline: '12–18 Days',
          desc: 'High-value Tamil Nadu State subsidies up to ₹75L (NEEDS) or ₹1.50 Cr (AABCS for SC/ST) with interest subvention via DIC / TIIC.',
        });
      }
      if (sector === 'manufacturing' || sector === 'food') {
        licenses.push({
          name: 'TN MSME 25% Capital Subsidy & LTPT Power Rebate',
          category: 'Tamil Nadu Govt Scheme',
          status: 'strongly-recommended',
          timeline: 'Post-Sanction',
          desc: '25% subsidy on eligible plant & machinery plus 20% Low Tension Power Tariff subsidy for 36 months.',
        });
      }
      documents.push('Tamil Nadu Nativity / Residence Proof & Community Certificate (for NEEDS / AABCS / UYEGP)');
    }

    // Pan-India Central Loan Schemes
    if (sector === 'manufacturing' || sector === 'food' || sector === 'services') {
      licenses.push({
        name: 'PMEGP Margin Money Subsidy (15%–35%)',
        category: 'Central Govt Scheme',
        status: 'strongly-recommended',
        timeline: '10–14 Days',
        desc: 'KVIC / DIC margin money subsidy up to ₹50L (Manufacturing) or ₹20L (Service) with 15%–35% subsidy.',
      });
    }

    licenses.push({
      name:
        turnover === 'tier1' || turnover === 'tier2'
          ? 'PMMY (MUDRA) / Stand-Up India Collateral-Free Loan'
          : 'CGTMSE Collateral-Free Bank Loan Guarantee (up to ₹5 Cr)',
      category: 'Collateral-Free Credit',
      status: 'strongly-recommended',
      timeline: '7–14 Days',
      desc:
        turnover === 'tier1' || turnover === 'tier2'
          ? 'Zero-collateral working capital & term loans up to ₹20L (MUDRA) or ₹10L–₹1Cr for Women/SC/ST (Stand-Up India).'
          : 'SIDBI-backed guarantee cover enabling collateral-free Term Loans and Cash Credit limits up to ₹5 Crores.',
    });

    documents.push('GST-verified Plant & Machinery Quotations + Bankable DPR');

    // FSSAI logic
    if (sector === 'food') {
      if (turnover === 'tier1') {
        licenses.push({
          name: 'FSSAI Basic Registration (Form A)',
          category: 'Food Safety',
          status: 'mandatory',
          timeline: '3–7 Days',
          desc: 'Statutory registration required for food businesses with annual turnover under ₹12 Lakhs.',
        });
      } else if (turnover === 'tier2' || turnover === 'tier3') {
        licenses.push({
          name: 'FSSAI State License (Form B)',
          category: 'Food Safety',
          status: 'mandatory',
          timeline: '15–20 Days',
          desc: 'Mandatory license for processing units, bakeries, or cloud kitchens with turnover between ₹12L and ₹20Cr.',
        });
        documents.push('Plant layout drawing & Machinery list with horsepower');
        documents.push('Water testing report from NABL accredited laboratory');
      } else {
        licenses.push({
          name: 'FSSAI Central License',
          category: 'Food Safety',
          status: 'mandatory',
          timeline: '25–35 Days',
          desc: 'Required for turnover exceeding ₹20 Crores or interstate multi-unit manufacturing facilities.',
        });
      }
    }

    // GST logic
    if (turnover === 'tier1') {
      if (sector === 'ecommerce' || sector === 'export') {
        licenses.push({
          name: 'GST Registration (GSTIN)',
          category: 'Taxation',
          status: 'mandatory',
          timeline: '3–5 Days',
          desc: 'Mandatory under CGST Section 24 for e-commerce sellers and export goods regardless of turnover.',
        });
      } else {
        licenses.push({
          name: 'GST Registration (GSTIN)',
          category: 'Taxation',
          status: 'optional',
          timeline: '3–5 Days',
          desc: 'Recommended for machinery ITC claims, B2B invoicing, and institutional bank term loans.',
        });
      }
    } else {
      licenses.push({
        name: 'GST Registration (GSTIN)',
        category: 'Taxation',
        status: 'mandatory',
        timeline: '3–5 Days',
        desc: 'Mandatory statutory tax registration for turnover above threshold (₹20L services / ₹40L goods).',
      });
    }

    // Export / IEC
    if (sector === 'export' || turnover === 'tier4') {
      licenses.push({
        name: 'Import Export Code (IEC) - DGFT & GST LUT',
        category: 'Foreign Trade',
        status: sector === 'export' ? 'mandatory' : 'strongly-recommended',
        timeline: '2–3 Days',
        desc: 'Mandatory DGFT code and Letter of Undertaking for customs clearance and zero-rated exports.',
      });
    }

    // Class 3 DSC USB Token (Signing + Encryption)
    licenses.push({
      name: 'Class 3 DSC USB Token (Signing + Encryption)',
      category: 'Digital Authentication',
      status: sector === 'export' || turnover === 'tier3' || turnover === 'tier4' ? 'mandatory' : 'strongly-recommended',
      timeline: '1–2 Days',
      desc: 'FIPS-compliant Class 3 Combo USB token for legally binding electronic signing and encryption across MCA, GST, Income Tax, EPFO, DGFT, GeM, e-Tendering, and corporate portals.',
    });

    return { licenses, documents };
  };

  const { licenses, documents } = getRoadmap();

  const handleCopyChecklist = () => {
    const text = `Sensei Solutions - Scheme Eligibility & Compliance Checklist (${
      region === 'tamilnadu' ? 'Tamil Nadu' : 'Pan-India'
    })\n\nMandatory Documents:\n${documents
      .map((d, i) => `${i + 1}. ${d}`)
      .join('\n')}\n\nEligible Schemes & Licenses:\n${licenses
      .map((l) => `- ${l.name} (${l.category} · ${l.timeline})`)
      .join('\n')}\n\nAssisted by Sensei Solutions (WhatsApp: +91 82484 33141 / solutionsbysensei@gmail.com)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `Hello Sensei Solutions! I completed your Scheme & Compliance Audit:\n- State: ${
        region === 'tamilnadu' ? 'Tamil Nadu' : 'Other Indian State'
      }\n- Sector: ${sector.toUpperCase()}\n- Scale: ${turnover}\n\nI want to apply for:\n${licenses
        .map((l) => `• ${l.name}`)
        .join('\n')}\n\nPlease share DPR fees and eligibility verification.`
    );
    window.open(`https://wa.me/918248433141?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="compliance-diagnostic" className="py-14 sm:py-20 bg-white/75 backdrop-blur-md border-b border-emerald-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-100/70 px-2.5 py-1 rounded border border-emerald-200">
            <ClipboardCheck className="w-3.5 h-3.5 text-emerald-700" />
            <span>Interactive Scheme & Compliance Matcher</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-3">
            Government Scheme Eligibility & License Audit
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Select your state, business sector, and project scale to discover every eligible Central & Tamil Nadu Government loan subsidy and statutory license required.
          </p>
        </div>

        {/* Step Selectors */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7 mb-8 space-y-6">
          {/* State / Region Selection */}
          <div>
            <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">
              Step 1: Select Business Location
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-xl">
              <button
                type="button"
                onClick={() => setRegion('tamilnadu')}
                className={`px-4 py-2.5 text-xs font-bold rounded-lg border text-left transition-all cursor-pointer ${
                  region === 'tamilnadu'
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                Tamil Nadu (Unlocks NEEDS, AABCS, UYEGP, TAHDCO + All Central Schemes)
              </button>
              <button
                type="button"
                onClick={() => setRegion('india')}
                className={`px-4 py-2.5 text-xs font-bold rounded-lg border text-left transition-all cursor-pointer ${
                  region === 'india'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                Other Indian States (PMFME, PMEGP, MUDRA, CGTMSE & Stand-Up India)
              </button>
            </div>
          </div>

          {/* Sector Selection */}
          <div>
            <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">
              Step 2: Choose Your Primary Industry Sector
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {[
                { id: 'food', label: 'Food & Agro Processing' },
                { id: 'manufacturing', label: 'Manufacturing & Ind.' },
                { id: 'ecommerce', label: 'E-Commerce & D2C' },
                { id: 'services', label: 'Services & Trades' },
                { id: 'export', label: 'Export / Import Trade' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSector(item.id as any)}
                  className={`px-3 py-2.5 text-xs font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                    sector === item.id
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Turnover / Project Scale Selection */}
          <div>
            <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">
              Step 3: Projected Annual Turnover / Enterprise Scale
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'tier1', label: 'Under ₹12 Lakhs / yr', sub: 'Micro / Starter' },
                { id: 'tier2', label: '₹12 Lakhs – ₹40 Lakhs', sub: 'Growing Unit' },
                { id: 'tier3', label: '₹40 Lakhs – ₹1.5 Crore', sub: 'Small Enterprise' },
                { id: 'tier4', label: 'Above ₹1.5 Crore', sub: 'Medium Scale' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTurnover(item.id as any)}
                  className={`px-3 py-2.5 text-left rounded-lg border transition-all cursor-pointer ${
                    turnover === item.id
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold">{item.label}</div>
                  <div className={`text-[11px] ${turnover === item.id ? 'text-slate-300' : 'text-slate-500'}`}>
                    {item.sub}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Audit Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Licenses & Schemes Roadmap */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-base font-bold text-slate-900">
                Eligible Loan Schemes & Statutory Licenses ({licenses.length})
              </h3>
              <span className="text-xs text-slate-500">
                {region === 'tamilnadu' ? 'Tamil Nadu + Central' : 'Pan-India'} · {sector.toUpperCase()}
              </span>
            </div>

            <div className="space-y-3">
              {licenses.map((lic, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-xl p-4.5 transition-all hover:border-slate-300 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-slate-500">
                          {lic.category}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                            lic.status === 'mandatory'
                              ? 'bg-rose-50 text-rose-700 border border-rose-200/60'
                              : lic.status === 'strongly-recommended'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/60'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {lic.status === 'mandatory'
                            ? 'Mandatory'
                            : lic.status === 'strongly-recommended'
                            ? 'Eligible Subsidy / Loan'
                            : 'Recommended'}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{lic.name}</h4>
                      <p className="text-xs text-slate-600 mt-1">{lic.desc}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="inline-block text-xs font-mono font-medium text-emerald-800 bg-emerald-50 px-2 py-1 rounded">
                        {lic.timeline}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Documentation Checklist Sidebar */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-bold text-slate-900">
                    Document Checklist
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyChecklist}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Checklist</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-slate-600">
                Keep digital PDF or clear photo copies of these documents ready to initiate your scheme DPR and compliance filing:
              </p>

              <ul className="space-y-2.5 text-xs text-slate-700">
                {documents.map((doc, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 border-t border-slate-200 space-y-2">
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Verify Scheme Eligibility on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="text-[11px] text-center text-slate-500">
                  Direct connection with Sensei Solutions scheme & DPR advisors
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
