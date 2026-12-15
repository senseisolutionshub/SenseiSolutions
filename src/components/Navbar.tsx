import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/88 backdrop-blur-md border-b border-emerald-200/80 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-16 sm:h-18">
          {/* Zone 1: Brand Logo + Wordmark */}
          <a
            href="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <img
              src="/assets/aistudio/IMG-20261113-WA0002_3c179fa7.jpg"
              alt="Sensei Solutions Logo"
              className="h-10 w-10 sm:h-11 sm:w-11 object-contain rounded-xl bg-white p-0.5 border border-emerald-200 shadow-2xs shrink-0"
            />
            <div className="flex flex-col leading-none">
              <div className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 flex items-center gap-1">
                <span>Sensei</span>
                <span className="text-emerald-700">Solutions</span>
              </div>
              <span className="text-[10px] font-medium text-emerald-800/80 tracking-wide mt-0.5 hidden sm:block">
                Solutions, Guaranteed.
              </span>
            </div>
          </a>

          {/* Zone 2: 5 clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-7 text-xs lg:text-sm font-medium text-slate-700">
            <a
              href="#compliances"
              className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0"
            >
              Compliances
            </a>
            <a
              href="#web-marketing"
              className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0"
            >
              Web & Marketing
            </a>
            <a
              href="#compliance-diagnostic"
              className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0"
            >
              License Audit
            </a>
            <a
              href="#loan-schemes"
              className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0"
            >
              Subsidised Loans
            </a>
            <a
              href="#quote-estimator"
              className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0"
            >
              Estimator
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenConsultation}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:text-emerald-800 rounded-lg hover:bg-emerald-50 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-emerald-200 bg-white/95 backdrop-blur-md px-4 pt-3 pb-5 space-y-2.5">
          <a
            href="#compliances"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-800 hover:text-emerald-700 py-1.5"
          >
            Certifications & Compliances
          </a>
          <a
            href="#web-marketing"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-800 hover:text-emerald-700 py-1.5"
          >
            Website Development & Marketing
          </a>
          <a
            href="#compliance-diagnostic"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-800 hover:text-emerald-700 py-1.5"
          >
            License & Compliance Audit
          </a>
          <a
            href="#loan-schemes"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-800 hover:text-emerald-700 py-1.5"
          >
            Subsidised Loan Schemes (PMFME, PMEGP, NEEDS, AABCS)
          </a>
          <a
            href="#pmfme-calculator"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-800 hover:text-emerald-700 py-1.5"
          >
            Subsidised Loan Calculator
          </a>
          <a
            href="#quote-estimator"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-800 hover:text-emerald-700 py-1.5"
          >
            Instant Package Estimator
          </a>
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg cursor-pointer"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
