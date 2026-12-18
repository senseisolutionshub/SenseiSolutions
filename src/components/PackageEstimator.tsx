import React, { useState } from 'react';
import { Check, ArrowRight, MessageSquare, Sparkles } from 'lucide-react';
import { CATALOG_SERVICES, CatalogServiceItem } from '../data/catalogData';

interface PackageEstimatorProps {
  onBookCustomPackage: (items: CatalogServiceItem[], total: number) => void;
}

export const PackageEstimator: React.FC<PackageEstimatorProps> = ({ onBookCustomPackage }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'fssai_state',
    'gst_reg',
    'udyam',
    'ecommerce',
  ]);

  const toggleService = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 1) {
        setSelectedIds(selectedIds.filter((item) => item !== id));
      }
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectPreset = (preset: 'compliance_launch' | 'd2c_ecommerce' | 'loan_dpr_suite') => {
    if (preset === 'compliance_launch') {
      setSelectedIds(['fssai_state', 'gst_reg', 'udyam', 'iec']);
    } else if (preset === 'd2c_ecommerce') {
      setSelectedIds(['ecommerce', 'whatsapp_api', 'fssai_basic', 'gst_reg']);
    } else if (preset === 'loan_dpr_suite') {
      setSelectedIds(['pmfme_pmegp', 'tn_needs_aabcs', 'gst_reg', 'udyam']);
    }
  };

  const selectedServices = CATALOG_SERVICES.filter((s) => selectedIds.includes(s.id));
  const subtotal = selectedServices.reduce((acc, curr) => acc + curr.price, 0);

  // Bundle discount: 10% for 3+ services
  const discount = selectedServices.length >= 3 ? Math.round(subtotal * 0.1) : 0;
  const grandTotal = subtotal - discount;

  const formatINR = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleWhatsAppQuote = () => {
    const list = selectedServices.map((s) => `• ${s.name} (${formatINR(s.price)})`).join('\n');
    const text = encodeURIComponent(
      `Hello Sensei Solutions! I configured a customized service package on senseisolutions.in:\n\n${list}\n\nSubtotal: ${formatINR(
        subtotal
      )}\nBundle Discount: -${formatINR(discount)}\nEstimated Total: ${formatINR(
        grandTotal
      )}\n\nPlease connect with me to schedule our consultation and begin paperwork.`
    );
    window.open(`https://wa.me/918248433141?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="quote-estimator" className="py-14 sm:py-20 bg-emerald-50/70 backdrop-blur-md border-b border-emerald-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-100/70 px-2.5 py-1 rounded border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            <span>Transparent Pricing & Transparent Scopes</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-3">
            Instant Service Package Estimator
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Pick from curated Central & Tamil Nadu scheme launch bundles or tailor your own combination of DPR filings, statutory compliances, web systems, and WhatsApp automation.
          </p>
        </div>

        {/* Preset Bundles Quick Selector */}
        <div className="mb-8">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">
            Quick-Select Curated Bundles
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => selectPreset('compliance_launch')}
              className="p-3.5 text-left rounded-xl border border-slate-200 hover:border-emerald-600 bg-slate-50 hover:bg-emerald-50/40 transition-all cursor-pointer group"
            >
              <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-800">
                Full Compliance & Certification Suite
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                FSSAI State + GSTIN + Udyam MSME + DGFT IEC
              </div>
            </button>

            <button
              type="button"
              onClick={() => selectPreset('d2c_ecommerce')}
              className="p-3.5 text-left rounded-xl border border-slate-200 hover:border-emerald-600 bg-slate-50 hover:bg-emerald-50/40 transition-all cursor-pointer group"
            >
              <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-800">
                Website, E-Commerce & Marketing Suite
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Custom Store + WhatsApp API + FSSAI + GSTIN
              </div>
            </button>

            <button
              type="button"
              onClick={() => selectPreset('loan_dpr_suite')}
              className="p-3.5 text-left rounded-xl border border-slate-200 hover:border-emerald-600 bg-slate-50 hover:bg-emerald-50/40 transition-all cursor-pointer group"
            >
              <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-800">
                Subsidised Loan DPR & Scheme Suite
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                PMFME/PMEGP or TN NEEDS/AABCS + GSTIN + Udyam
              </div>
            </button>
          </div>
        </div>

        {/* Interactive Customizer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Service Toggles Column */}
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider pb-1">
              Select or Toggle Individual Services ({selectedServices.length} Selected)
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CATALOG_SERVICES.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleService(item.id)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/30 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <img
                          src={item.imagePath}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-lg object-cover border border-slate-200 bg-slate-100 shrink-0 mt-0.5"
                        />
                        <div className="min-w-0">
                          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                            {item.category}
                          </span>
                          <div className="text-xs sm:text-sm font-bold text-slate-900 leading-snug mt-0.5">
                            {item.name}
                          </div>
                        </div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isSelected ? 'bg-emerald-600 text-white' : 'border border-slate-300'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </div>

                    <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-mono text-[11px]">{item.timeline}</span>
                      <span className="font-mono font-bold tabular-nums text-slate-900">
                        {formatINR(item.price)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pricing Summary Box */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-xl p-6 sm:p-7 shadow-lg space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Estimated Service Fee
              </span>
              <span className="text-xs text-emerald-400 font-semibold">
                {selectedServices.length >= 3 ? '10% Multi-Service Rebate' : 'Standard Advisory'}
              </span>
            </div>

            {/* Selected item lines */}
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {selectedServices.map((service) => (
                <div key={service.id} className="flex items-center justify-between text-xs">
                  <span className="text-slate-300 truncate max-w-[210px] sm:max-w-[260px]">
                    {service.name}
                  </span>
                  <span className="font-mono text-slate-200 shrink-0">
                    {formatINR(service.price)}
                  </span>
                </div>
              ))}
            </div>

            {selectedIds.includes('tn_govt_tenders') && !selectedIds.includes('dsc_token') && (
              <div className="bg-amber-500/10 border border-amber-400/30 rounded-lg p-3 flex items-center justify-between gap-2.5 text-[11px]">
                <span className="text-amber-200 leading-snug">
                  TN Govt e-Tenders require a Class 3 DSC USB Token (Signing + Encryption) — billed separately at ₹5,000.
                </span>
                <button
                  type="button"
                  onClick={() => toggleService('dsc_token')}
                  className="px-2.5 py-1.5 font-semibold text-slate-900 bg-amber-300 hover:bg-amber-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  + Add DSC (₹5,000)
                </button>
              </div>
            )}

            {/* Calculations */}
            <div className="border-t border-slate-800 pt-4 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Services Subtotal:</span>
                <span className="font-mono">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Bundle Incentive (10%):</span>
                  <span className="font-mono">-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between items-baseline pt-2 border-t border-slate-800">
                <span className="text-sm font-bold text-white">Estimated Professional Fee:</span>
                <span className="text-2xl font-black text-emerald-400 font-mono tabular-nums">
                  {formatINR(grandTotal)}
                </span>
              </div>
              <div className="text-[11px] text-slate-400">
                *Government statutory challan fees (e.g. FSSAI state treasury / GST department fees) are payable directly as per actual receipts.
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 space-y-2.5">
              <button
                type="button"
                onClick={() => onBookCustomPackage(selectedServices, grandTotal)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold text-slate-900 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer"
              >
                <span>Book Package & Start Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleWhatsAppQuote}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                <span>Send Estimate to WhatsApp (+91 82484 33141)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
