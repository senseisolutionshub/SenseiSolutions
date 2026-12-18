import React, { useState, useEffect } from 'react';
import { Mail, MessageSquare, Clock, Send, CheckCircle2, Shield, MapPin, ExternalLink } from 'lucide-react';

const GOOGLE_MAPS_SHORT_LINK = 'https://maps.app.goo.gl/eKynPRUpuSFQcydi6';

interface ContactSectionProps {
  initialService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService }) => {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [service, setService] = useState(
    initialService || 'FSSAI Food Safety Licensing (Basic / State / Central)'
  );
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !mobile.trim()) {
      setErrorMsg('Please enter your full name and valid 10-digit mobile number.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleOpenWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Sensei Solutions! My name is ${fullName || 'Entrepreneur'}. I am inquiring regarding ${service}.\nBusiness & Location: ${businessName || 'New Venture'}\nMessage: ${message || 'Looking for expert advisory.'}`
    );
    window.open(`https://wa.me/918248433141?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-14 sm:py-20 bg-white/75 backdrop-blur-md border-b border-emerald-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact & Channel Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-start gap-3.5">
              <img
                src="/assets/aistudio/IMG-20261113-WA0002_3c179fa7.jpg"
                alt="Sensei Solutions Logo"
                className="w-14 h-14 object-contain rounded-xl bg-white p-1 border border-emerald-200 shadow-xs shrink-0"
              />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  Get In Touch With Advisors
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
                  Begin Your Loan & Compliance Filing
                </h2>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              Have questions about Central & Tamil Nadu Government loan subsidies (PMFME, PMEGP, NEEDS, AABCS, UYEGP, Mudra, CGTMSE), bankable DPRs, FSSAI licensing, or custom e-commerce websites? Speak directly with our specialists.
            </p>

            {/* Direct Contact Cards */}
            <div className="space-y-3">
              <a
                href="https://wa.me/918248433141"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-white/95 rounded-xl border border-emerald-200/80 hover:border-emerald-500 hover:shadow-xs transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-500">Official WhatsApp & Mobile</div>
                  <div className="text-sm font-bold text-slate-900 font-mono">+91 82484 33141</div>
                  <div className="text-[11px] text-emerald-700">Instant Chat & Scheme Review</div>
                </div>
              </a>

              <a
                href="mailto:solutionsbysensei@gmail.com"
                className="flex items-center gap-4 p-4 bg-white/95 rounded-xl border border-emerald-200/80 hover:border-emerald-500 hover:shadow-xs transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-500">Direct Email Consultation</div>
                  <div className="text-sm font-bold text-slate-900 truncate">solutionsbysensei@gmail.com</div>
                  <div className="text-[11px] text-slate-500">Official Case Inquiries & DPR briefs</div>
                </div>
              </a>
            </div>

            {/* Office Address & Google Maps Link */}
            <div className="p-4 bg-white/95 rounded-xl border border-emerald-200/80">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="text-xs font-semibold text-slate-500">Office Address</div>
                    <a
                      href={GOOGLE_MAPS_SHORT_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <address className="not-italic text-xs text-slate-700 leading-relaxed mt-1">
                    <span className="font-bold text-slate-900 block">Sensei Solutions</span>
                    Shop No. 1, Poomalai Vaniga Valagam,
                    <br />
                    Velur Road (Opp. to Tiruchengode Town Police Station),
                    <br />
                    Tiruchengode, Namakkal, Tamil Nadu - 637211, India.
                  </address>
                </div>
              </div>
            </div>

            {/* Advisory Guarantee & Hours */}
            <div className="p-4 bg-white/95 rounded-xl border border-emerald-200/80 space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Working Hours: Mon – Sat (9:30 AM to 7:00 PM IST)</span>
              </div>
              <p>
                Prompt assistance across all 38 districts of Tamil Nadu and all Indian states. Transparent documentation reviews with zero hidden surcharges.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form */}
          <div className="lg:col-span-7 bg-white/95 rounded-2xl border border-emerald-200/80 p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Inquiry Received Successfully!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong className="text-slate-800">{fullName}</strong>. A dedicated scheme and compliance advisor from Sensei Solutions will review your requirements for <strong className="text-slate-800">{service}</strong> and contact you shortly.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleOpenWhatsApp}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Continue on WhatsApp (+91 82484 33141)</span>
                  </button>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setMobile('');
                      setMessage('');
                    }}
                    className="w-full sm:w-auto px-4 py-3 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Schedule a Free Discovery Advisory Call
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill in your details below and our specialists will revert within 2 business hours.
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-rose-50 text-rose-700 rounded-lg text-xs font-medium border border-rose-200">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full text-xs rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full text-xs rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@business.com"
                      className="w-full text-xs rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Business Name & District / State
                    </label>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Sri Agro Foods, Coimbatore, TN"
                      className="w-full text-xs rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Primary Loan Scheme / Service Needed
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full text-xs rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="FSSAI Food Safety Licensing (Basic / State / Central)">
                      FSSAI Food Safety Licensing (Basic, State, or Central)
                    </option>
                    <option value="GST & Udyam MSME Registration">
                      GSTIN Registration & Udyam MSME Certificate
                    </option>
                    <option value="Class 3 DSC USB Token (Signing + Encryption)">
                      Class 3 DSC USB Token (Signing + Encryption — ₹5,000)
                    </option>
                    <option value="Tamil Nadu Govt e-Tenders (Highways, DRDA, Fisheries, TASMAC)">
                      Tamil Nadu Govt e-Tenders (Highways, DRDA, Fisheries, TASMAC — ₹10,000 · DSC Separate)
                    </option>
                    <option value="Trademark, ISO & Company Incorporation">
                      Trademark (TM), ISO 9001/22000 & Company Registration
                    </option>
                    <option value="Import Export Code (IEC) & DGFT Gate">
                      Import Export Code (IEC) & Foreign Trade
                    </option>
                    <option value="Custom E-Commerce Website & Payment Gateway">
                      Custom E-Commerce Website & Indian Payment Gateway
                    </option>
                    <option value="WhatsApp Cloud API & Digital Marketing">
                      WhatsApp Cloud API, Catalog & Digital Marketing
                    </option>
                    <option value="PMFME / PMEGP / Central Govt Loan & DPR">
                      Subsidised Loan: PMFME (35%) / PMEGP (15%–35%) & DPR
                    </option>
                    <option value="TN NEEDS Scheme (25% Subsidy + 3% Interest Subvention)">
                      Subsidised Loan: TN NEEDS (25% Subsidy + 3% Interest)
                    </option>
                    <option value="TN AABCS Scheme (35% Subsidy + 6% Interest Subvention)">
                      Subsidised Loan: TN AABCS (35% Subsidy + 6% Interest)
                    </option>
                    <option value="TN UYEGP / Kalaignar Kaivinai / TAHDCO">
                      Subsidised Loan: TN UYEGP / Kalaignar Kaivinai / TAHDCO
                    </option>
                    <option value="TN MSME 25% Capital Subsidy & Power Rebate">
                      Subsidised Loan: TN MSME 25% Capital Subsidy & TANSIDCO
                    </option>
                    <option value="MUDRA / CGTMSE Collateral-Free / Stand-Up India">
                      Subsidised Loan: MUDRA / CGTMSE / Stand-Up India / AIF
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Project Requirements / Notes
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide project details such as loan amount, machinery cost, category, district, or e-commerce requirements..."
                    className="w-full text-xs rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <Shield className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Confidential & NDAs Respected</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer shadow-sm"
                  >
                    <span>Submit Consultation Request</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
