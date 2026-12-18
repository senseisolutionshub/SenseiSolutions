import React from 'react';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-emerald-950/95 backdrop-blur-md text-emerald-100/80 text-xs border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand info with Logo */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-4">
            <a href="/" className="inline-flex items-center gap-3.5 group">
              <img
                src="/assets/aistudio/IMG-20261113-WA0002_3c179fa7.jpg"
                alt="Sensei Solutions - Solutions, Guaranteed."
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-2xl bg-white p-1.5 shadow-md border border-emerald-200/40 shrink-0"
              />
              <div>
                <div className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                  <span>Sensei</span>
                  <span className="text-emerald-400">Solutions</span>
                </div>
                <div className="text-[11px] font-medium text-emerald-300 mt-0.5">
                  Solutions, Guaranteed.
                </div>
              </div>
            </a>
            <p className="text-emerald-100/75 max-w-sm leading-relaxed text-xs">
              Sensei Solutions provides end-to-end business advisory, Central & Tamil Nadu Government loan & subsidy consultancy (PMFME, PMEGP, NEEDS, AABCS, UYEGP, Mudra, CGTMSE), statutory registrations (FSSAI, GST, Udyam, IEC), custom e-commerce engineering, and WhatsApp marketing automation.
            </p>
            <div className="pt-1 flex flex-col gap-1.5 text-emerald-100 font-mono text-[11px]">
              <a
                href="mailto:solutionsbysensei@gmail.com"
                className="hover:text-emerald-300 transition-colors flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>solutionsbysensei@gmail.com</span>
              </a>
              <a
                href="https://wa.me/918248433141"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-300 transition-colors flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>+91 82484 33141 (WhatsApp / Call)</span>
              </a>
            </div>

            {/* Minimal Social Media Handles */}
            <div className="pt-1 flex flex-wrap items-center gap-2" aria-label="Sensei Solutions Social Media">
              <a
                href="https://share.google/i5ah9nsGATenAmGgk"
                target="_blank"
                rel="noopener noreferrer"
                title="Google"
                aria-label="Sensei Solutions on Google"
                className="w-8 h-8 rounded-lg bg-emerald-900/60 border border-emerald-800/80 hover:bg-emerald-800 hover:border-emerald-500/60 text-emerald-200 hover:text-white transition-colors flex items-center justify-center"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/senseisolutions1"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                aria-label="Sensei Solutions on Facebook"
                className="w-8 h-8 rounded-lg bg-emerald-900/60 border border-emerald-800/80 hover:bg-emerald-800 hover:border-emerald-500/60 text-emerald-200 hover:text-white transition-colors flex items-center justify-center"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-8.8h2.95l.44-3.43H13.5V7.58c0-.99.28-1.67 1.7-1.67h1.82V2.84c-.31-.04-1.4-.14-2.66-.14-2.63 0-4.43 1.6-4.43 4.55v2.52H7v3.43h2.93V22h3.57z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/senseisolutions_"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                aria-label="Sensei Solutions on Instagram"
                className="w-8 h-8 rounded-lg bg-emerald-900/60 border border-emerald-800/80 hover:bg-emerald-800 hover:border-emerald-500/60 text-emerald-200 hover:text-white transition-colors flex items-center justify-center"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm9.65 1.55a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
                </svg>
              </a>
              <a
                href="https://www.threads.com/@senseisolutions_"
                target="_blank"
                rel="noopener noreferrer"
                title="Threads"
                aria-label="Sensei Solutions on Threads"
                className="w-8 h-8 rounded-lg bg-emerald-900/60 border border-emerald-800/80 hover:bg-emerald-800 hover:border-emerald-500/60 text-emerald-200 hover:text-white transition-colors flex items-center justify-center"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.563c-1.108-3.972-3.895-5.997-8.293-6.028-2.927.021-5.134.962-6.562 2.796-1.337 1.716-2.03 4.138-2.06 7.196.03 3.058.723 5.48 2.06 7.196 1.428 1.834 3.635 2.775 6.562 2.796 2.416-.018 4.248-.592 5.448-1.707 1.418-1.318 1.38-2.967.916-3.997-.322-.714-.926-1.29-1.745-1.682-.175 1.503-.673 2.707-1.482 3.585-.966 1.048-2.297 1.621-3.958 1.703-1.267.063-2.463-.27-3.368-.938-1.015-.749-1.608-1.84-1.669-3.073-.06-1.22.435-2.37 1.394-3.237.905-.818 2.177-1.288 3.78-1.397 1.073-.073 2.084-.017 3.015.164-.13-.833-.444-1.487-.937-1.946-.617-.574-1.506-.872-2.642-.886h-.05c-.975 0-1.918.308-2.587.845l-1.348-1.59c1.043-.84 2.438-1.32 3.924-1.355h.068c1.693.02 3.055.524 4.048 1.498.918.902 1.454 2.132 1.597 3.657.69.286 1.306.663 1.825 1.124 1.036.92 1.683 2.126 1.872 3.488.352 2.536-.525 4.863-2.404 6.563-1.608 1.456-3.91 2.208-6.842 2.237zm-.554-9.826c-.207 0-.417.007-.627.022-1.816.124-3.04.92-2.97 2.341.055 1.12 1.073 1.883 2.495 1.813 1.707-.084 3.124-.907 3.314-3.83-.68-.23-1.43-.346-2.212-.346z" />
                </svg>
              </a>
              <a
                href="https://x.com/senseisolution"
                target="_blank"
                rel="noopener noreferrer"
                title="X (Twitter)"
                aria-label="Sensei Solutions on X"
                className="w-8 h-8 rounded-lg bg-emerald-900/60 border border-emerald-800/80 hover:bg-emerald-800 hover:border-emerald-500/60 text-emerald-200 hover:text-white transition-colors flex items-center justify-center"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@senseisolutions1"
                target="_blank"
                rel="noopener noreferrer"
                title="YouTube"
                aria-label="Sensei Solutions on YouTube"
                className="w-8 h-8 rounded-lg bg-emerald-900/60 border border-emerald-800/80 hover:bg-emerald-800 hover:border-emerald-500/60 text-emerald-200 hover:text-white transition-colors flex items-center justify-center"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav Mirror: Compliance & Digital */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Compliances & Web
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#compliances" className="hover:text-white transition-colors">
                  FSSAI Food Safety Licensing
                </a>
              </li>
              <li>
                <a href="#compliances" className="hover:text-white transition-colors">
                  GST, Udyam & DGFT IEC
                </a>
              </li>
              <li>
                <a href="#compliances" className="hover:text-white transition-colors">
                  Trademark & ISO Certification
                </a>
              </li>
              <li>
                <a href="#compliances" className="hover:text-white transition-colors">
                  Class 3 DSC USB Token (Signing & Encryption)
                </a>
              </li>
              <li>
                <a href="#compliances" className="hover:text-white transition-colors">
                  Tamil Nadu Govt e-Tenders
                </a>
              </li>
              <li>
                <a href="#web-marketing" className="hover:text-white transition-colors">
                  Custom E-Commerce Stores
                </a>
              </li>
              <li>
                <a href="#web-marketing" className="hover:text-white transition-colors">
                  WhatsApp Cloud API & SEO
                </a>
              </li>
              <li>
                <a href="#quote-estimator" className="hover:text-white transition-colors">
                  Instant Package Estimator
                </a>
              </li>
            </ul>
          </div>

          {/* Nav Mirror: Subsidised Loan Schemes */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Subsidised Loans
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#loan-schemes" className="hover:text-white transition-colors">
                  PMFME (35% Food Subsidy)
                </a>
              </li>
              <li>
                <a href="#loan-schemes" className="hover:text-white transition-colors">
                  PMEGP (15%–35% Subsidy)
                </a>
              </li>
              <li>
                <a href="#loan-schemes" className="hover:text-white transition-colors">
                  TN NEEDS (25% + 3% Int.)
                </a>
              </li>
              <li>
                <a href="#loan-schemes" className="hover:text-white transition-colors">
                  TN AABCS (35% + 6% Int.)
                </a>
              </li>
              <li>
                <a href="#loan-schemes" className="hover:text-white transition-colors">
                  TN UYEGP & TAHDCO
                </a>
              </li>
              <li>
                <a href="#pmfme-calculator" className="hover:text-white transition-colors">
                  Subsidy & Loan Calculator
                </a>
              </li>
            </ul>
          </div>

          {/* Regional Advisory Notice & Office Address */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Office & Advisory Desk
            </div>
            <address className="not-italic text-xs text-emerald-100/80 leading-relaxed flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Sensei Solutions</strong>
                <br />
                Shop No. 1, Poomalai Vaniga Valagam, Velur Road (Opp. to Tiruchengode Town Police Station), Tiruchengode, Namakkal, Tamil Nadu - 637211, India.
              </span>
            </address>
            <a
              href="https://maps.app.goo.gl/eKynPRUpuSFQcydi6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300 hover:text-emerald-200 hover:underline transition-colors"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Legal Notice */}
        <div className="border-t border-emerald-900 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-emerald-200/60 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Sensei Solutions (www.senseisolutions.in). All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Central & Tamil Nadu MSME Loan Advisory</span>
            <span aria-hidden="true">·</span>
            <span>Made for Indian Entrepreneurs</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
