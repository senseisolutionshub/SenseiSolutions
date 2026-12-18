/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesBento } from './components/ServicesBento';
import { ComplianceChecker } from './components/ComplianceChecker';
import { PackageEstimator } from './components/PackageEstimator';
import { SchemesDirectory } from './components/SchemesDirectory';
import { PmfmeCalculator, CalculatorSchemeId } from './components/PmfmeCalculator';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { ServiceItem, LoanScheme } from './data/servicesData';
import { applySeoMetadata, injectStructuredData } from './utils/seoManager';
import { MessageSquare } from 'lucide-react';
import greenLeafyBg from './assets/images/green_leafy_bg_1794541342469.jpg';

export default function App() {
  useEffect(() => {
    injectStructuredData();
    const params = new URLSearchParams(window.location.search);
    if (!params.has('service') && !params.has('category') && !params.has('scheme')) {
      applySeoMetadata();
    }
  }, []);

  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState<{
    serviceName?: string;
    details?: string;
  }>({});
  const [selectedCalculatorScheme, setSelectedCalculatorScheme] =
    useState<CalculatorSchemeId>('pmfme');
  const [calculatorOpenTrigger, setCalculatorOpenTrigger] = useState(0);

  const handleOpenConsultation = (serviceName?: string, details?: string) => {
    setModalInitialData({
      serviceName: serviceName || 'FSSAI / GST / Udyam Certification & Compliance',
      details: details || '',
    });
    setIsConsultationOpen(true);
  };

  const handleSelectServiceFromBento = (service: ServiceItem) => {
    handleOpenConsultation(
      service.title,
      `Inquiring for ${service.title}. Turnaround needed: ${service.estimatedDays}`
    );
  };

  const handleSimulateScheme = (calculatorId: CalculatorSchemeId) => {
    setSelectedCalculatorScheme(calculatorId);
    setCalculatorOpenTrigger((c) => c + 1);
    setTimeout(() => {
      const el = document.getElementById('pmfme-calculator');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleInquireScheme = (scheme: LoanScheme) => {
    handleOpenConsultation(
      `${scheme.acronym} — ${scheme.fullName}`,
      `Inquiring for ${scheme.acronym} (${scheme.subsidyHeadline}, ${scheme.maxSubsidy}). Project cost range: ${scheme.projectCostRange}.`
    );
  };

  const handleSelectProjectFromCalculator = (details: {
    schemeName: string;
    machineryCost: number;
    civilCost: number;
    totalProjectCost: number;
    subsidyAmount: number;
    bankLoan: number;
    category: string;
  }) => {
    const formatted = `${details.schemeName} for ${details.category}. Total Capex: ₹${(
      details.totalProjectCost / 100000
    ).toFixed(2)}L, Estimated Subsidy: ₹${(details.subsidyAmount / 100000).toFixed(
      2
    )}L, Required Loan: ₹${(details.bankLoan / 100000).toFixed(2)}L.`;
    handleOpenConsultation(details.schemeName, formatted);
  };

  const handleBookCustomPackage = (items: { name: string; price: number }[], total: number) => {
    const names = items.map((i) => i.name).join(', ');
    handleOpenConsultation(
      'Customized Service Package',
      `Selected Services: ${names}. Estimated fee: ₹${total.toLocaleString('en-IN')}`
    );
  };

  const handleFloatingWhatsApp = () => {
    const text = encodeURIComponent(
      'Hello Sensei Solutions! I am visiting senseisolutions.in and would like to speak with an advisor regarding certifications & compliances, website & marketing, or subsidised government loans.'
    );
    window.open(`https://wa.me/918248433141?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative min-h-screen text-slate-900 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Fixed Global Greeny Leafy Botanical Backdrop */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <img
          src={greenLeafyBg}
          alt=""
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/35 via-emerald-50/25 to-emerald-100/45" />
      </div>

      {/* Strict Top Bar Contract */}
      <Navbar onOpenConsultation={() => handleOpenConsultation()} />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero onOpenConsultation={() => handleOpenConsultation()} />

        {/* 1. Certifications (Compliances) First, then Website Development & Marketing */}
        <ServicesBento onSelectService={handleSelectServiceFromBento} />

        {/* Compliance & Certification Readiness Audit */}
        <ComplianceChecker />

        {/* Instant Quote Estimator & Custom Package Builder */}
        <PackageEstimator onBookCustomPackage={handleBookCustomPackage} />

        {/* 2. Separate Dedicated Section for Subsidised Loan Topic Later */}
        <SchemesDirectory
          onSimulateScheme={handleSimulateScheme}
          onInquireScheme={handleInquireScheme}
        />

        {/* Multi-Scheme Subsidised Loan & Subsidy Calculator */}
        <PmfmeCalculator
          selectedSchemeId={selectedCalculatorScheme}
          openTrigger={calculatorOpenTrigger}
          onSelectProjectForConsultation={handleSelectProjectFromCalculator}
        />

        {/* Knowledge Base & FAQ Accordion */}
        <FaqSection />

        {/* Direct Contact & Consultation Form */}
        <ContactSection />
      </main>

      {/* Corporate & Regulatory Footer */}
      <Footer />

      {/* Consultation Scheduling Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        initialData={modalInitialData}
      />

      {/* Floating Instant WhatsApp Action */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
        <button
          onClick={handleFloatingWhatsApp}
          className="flex items-center gap-2 px-4 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs rounded-full shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer border border-emerald-500/40"
          title="Direct WhatsApp Advisory (+91 82484 33141)"
          aria-label="Direct WhatsApp Advisory"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <span className="hidden sm:inline font-sans">Chat with Advisor</span>
        </button>
      </div>
    </div>
  );
}
