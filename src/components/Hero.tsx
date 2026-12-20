import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import heroBusinessGrowthImg from '../assets/images/hero_business_growth_1794337886858.jpg';

interface HeroProps {
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation }) => {
  const openWhatsApp = () => {
    const text = encodeURIComponent(
      'Hello Sensei Solutions! I would like advice on business certifications & compliances (FSSAI, GST, Udyam, IEC, Trademark), website development & marketing, and subsidised government loan schemes.'
    );
    window.open(`https://wa.me/918248433141?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative overflow-hidden bg-white/68 backdrop-blur-sm border-b border-emerald-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-900 bg-emerald-100/80 px-3 py-1.5 rounded-md border border-emerald-300/70">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Business Certifications, Web Engineering & Subsidised Loans</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] text-balance">
              Business Certifications, Website & Marketing Growth, and Subsidised Govt Loans
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-700 max-w-2xl leading-relaxed">
              Start on a compliant foundation with fast <strong className="font-semibold text-slate-900">FSSAI, GST, Udyam MSME, IEC & Trademark certifications</strong>, scale your revenue with <strong className="font-semibold text-slate-900">custom e-commerce websites & WhatsApp marketing</strong>, and unlock <strong className="font-semibold text-emerald-900">Central & Tamil Nadu subsidised loans</strong> (PMFME, PMEGP, NEEDS, AABCS, UYEGP & Mudra).
            </p>

            {/* CTAs */}
            <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#compliances"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>Certifications & Compliances</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#loan-schemes"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-emerald-950 bg-white/95 border border-emerald-300 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Subsidised Loan Schemes</span>
              </a>

              <button
                type="button"
                onClick={openWhatsApp}
                aria-label="Chat on WhatsApp"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-800 bg-white/90 hover:bg-white border border-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>WhatsApp</span>
              </button>
            </div>

            {/* Adjacency Trust Highlights */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-700 border-t border-emerald-200/60">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>FSSAI, GST & Udyam</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Trademark, ISO & IEC</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Websites & WA Marketing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>PMFME, PMEGP, NEEDS & AABCS</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Anchor */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-emerald-200 bg-emerald-950 shadow-xl aspect-4/3 lg:aspect-auto lg:h-[430px]">
              <img
                src={heroBusinessGrowthImg}
                alt="Sensei Solutions business advisory team collaborating with entrepreneurs"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/25 to-transparent" />

              {/* Brand Logo Emblem Badge */}
              <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-md rounded-xl p-1.5 border border-emerald-200/80 shadow-md flex items-center gap-2">
                <img
                  src="/assets/aistudio/IMG-20261113-WA0002_3c179fa7.jpg"
                  alt="Sensei Solutions"
                  className="w-11 h-11 object-contain rounded-lg"
                />
              </div>

              {/* Overlay card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-xl p-4 border border-emerald-100 shadow-md">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>Complete Business Enablement</span>
                  <span className="font-semibold text-emerald-700">Pan-India & TN</span>
                </div>
                <div className="text-sm font-bold text-slate-900">
                  Certifications · Websites & Marketing · Subsidised Loans
                </div>
                <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                  FSSAI, GST, Udyam & ISO · E-Commerce & WhatsApp API · Central & TN Loan DPRs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-Column KPI Strip (Certifications First, Web/Marketing Second, Subsidised Loans Third) */}
      <div className="border-t border-emerald-200/80 bg-emerald-50/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8">
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-emerald-950 font-mono tabular-nums">
                100+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-800">
                Certifications & Compliances
              </div>
              <p className="text-xs text-slate-600">FSSAI, GST, Udyam, IEC & TM</p>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-emerald-950 font-mono tabular-nums">
                10+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-800">
                Websites & Marketing Engines
              </div>
              <p className="text-xs text-slate-600">UPI E-Commerce & WhatsApp API</p>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-emerald-950 font-mono tabular-nums">
                ₹70 Lakhs+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-800">
                Subsidised Loans Facilitated
              </div>
              <p className="text-xs text-slate-600">PMFME, PMEGP, NEEDS & AABCS</p>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-emerald-950 font-mono tabular-nums">
                100%
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-800">
                Tamil Nadu & Pan-India Desk
              </div>
              <p className="text-xs text-slate-600">Dedicated Advisory Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
