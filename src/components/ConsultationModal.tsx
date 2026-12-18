import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, MessageSquare, Send, Shield } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: {
    serviceName?: string;
    details?: string;
  };
}

const SERVICE_OPTIONS = [
  'FSSAI / GST / Udyam Certification & Compliance',
  'FSSAI Food Safety Licensing (State / Central)',
  'GSTIN Registration & Udyam Certificate',
  'Class 3 DSC USB Token (Signing + Encryption)',
  'Tamil Nadu Govt e-Tenders (Highways, DRDA, Fisheries, TASMAC) — ₹10,000 (DSC Separate)',
  'Trademark, ISO & Company Incorporation',
  'Import Export Code (IEC) & Foreign Trade',
  'Custom E-Commerce Store with UPI & Razorpay',
  'WhatsApp Cloud API & Digital Marketing',
  'Subsidised Loan: PMFME 35% Food Processing Subsidy & DPR',
  'Subsidised Loan: PMEGP (15%–35% KVIC/DIC Subsidy) & DPR',
  'Subsidised Loan: TN NEEDS (25% Subsidy + 3% Interest Subvention)',
  'Subsidised Loan: TN AABCS (35% Subsidy + 6% Interest Subvention)',
  'Subsidised Loan: TN UYEGP / Kalaignar Kaivinai / TAHDCO',
  'Subsidised Loan: TN MSME 25% Capital Subsidy & Power Rebate',
  'Subsidised Loan: MUDRA / CGTMSE Collateral-Free / Stand-Up India',
  'Customized Service Package',
];

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  initialData,
}) => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(
    initialData?.serviceName || SERVICE_OPTIONS[0]
  );
  const [notes, setNotes] = useState(initialData?.details || '');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('Morning (10:00 AM - 1:00 PM)');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      if (initialData?.serviceName) {
        setService(initialData.serviceName);
      }
      if (initialData?.details !== undefined) {
        setNotes(initialData.details);
      }
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Sensei Solutions! I booked an advisory consultation:\n- Name: ${name}\n- Mobile: ${mobile}\n- Service / Scheme: ${service}\n- Preferred Slot: ${preferredDate || 'Earliest available'} (${preferredSlot})\n- Details: ${notes || 'Looking forward to our call.'}`
    );
    window.open(`https://wa.me/918248433141?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const allOptions = SERVICE_OPTIONS.includes(service)
    ? SERVICE_OPTIONS
    : [service, ...SERVICE_OPTIONS];

  return (
    <div className="fixed inset-0 z-50 bg-emerald-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto border border-emerald-200 shadow-2xl p-5 sm:p-7 space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/IMG-20261113-WA0002_3c179fa7.jpg"
              alt="Sensei Solutions"
              className="w-11 h-11 object-contain rounded-xl bg-white p-0.5 border border-emerald-200 shrink-0"
            />
            <div>
              <div className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider">
                Free 15-Minute Advisory Call
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Schedule Your Sensei Consultation
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-900">
              Consultation Slot Confirmed!
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Our lead advisory specialist will call you at <strong className="text-slate-900 font-mono">{mobile}</strong> during your requested window regarding <strong className="text-slate-900">{service}</strong>.
            </p>

            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Confirm on WhatsApp with Advisor (+91 82484 33141)</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Karthik Sundaram"
                className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  WhatsApp / Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@business.in"
                  className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Loan Scheme / Service Focus
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {allOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Preferred Time Window
                </label>
                <select
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                  <option value="Afternoon (2:00 PM - 5:00 PM)">Afternoon (2:00 PM - 5:00 PM)</option>
                  <option value="Evening (5:00 PM - 7:00 PM)">Evening (5:00 PM - 7:00 PM)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Project Notes / Details
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention scheme, loan amount, machinery cost, district, or license status..."
                className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-100">
              <span className="text-[11px] text-slate-500 flex items-center gap-1">
                <Shield className="w-3 h-3 text-emerald-600" />
                <span>Zero obligation</span>
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Confirm Slot</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
