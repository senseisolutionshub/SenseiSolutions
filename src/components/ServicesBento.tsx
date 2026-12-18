import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { SERVICES_DATA, ServiceItem } from '../data/servicesData';
import { CATALOG_SERVICES } from '../data/catalogData';
import { CATEGORY_SEO } from '../data/seoData';
import { applyCategorySeo, applySeoMetadata, getCanonicalOrigin } from '../utils/seoManager';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileCheck,
  ArrowRight,
  X,
  ShieldCheck,
  Globe,
  Share2,
  Copy,
  Check,
  MessageSquare,
} from 'lucide-react';

interface ServicesBentoProps {
  onSelectService: (service: ServiceItem) => void;
}

interface ServiceShareButtonProps {
  service: ServiceItem;
  priceLabel: string | null;
  variant?: 'icon' | 'button';
  align?: 'left' | 'right';
}

const getServiceShareUrl = (service: ServiceItem): string => {
  if (typeof window === 'undefined') {
    return `https://senseisolutions.in/?service=${encodeURIComponent(service.id)}#services`;
  }
  const hash = service.category === 'compliance' ? 'compliances' : 'web-marketing';
  const url = new URL(window.location.href);
  url.searchParams.set('service', service.id);
  url.hash = hash;
  return url.toString();
};

const copyTextToClipboard = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
};

const ServiceShareButton: React.FC<ServiceShareButtonProps> = ({
  service,
  priceLabel,
  variant = 'icon',
  align = 'right',
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const shareUrl = getServiceShareUrl(service);
  const shareTitle = `${service.title} | Sensei Solutions`;
  const formattedPoints = service.shortDescPoints.map((pt) => `✓ ${pt}`).join('\n');
  const shareText = `${service.title}${priceLabel ? ` (${priceLabel})` : ''}\n${formattedPoints}\n\nView full scope & checklist:\n${shareUrl}`;
  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopyLink = async () => {
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setMenuOpen(false);
      }, 1500);
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: shareTitle,
        text: `${service.title}${priceLabel ? ` (${priceLabel})` : ''}\n${formattedPoints}`,
        url: shareUrl,
      });
      setMenuOpen(false);
    } catch {
      // User cancelled or native share unsupported in current context
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={`Share ${service.title}`}
        aria-expanded={menuOpen}
        title={`Share ${service.title}`}
        className={
          variant === 'button'
            ? 'inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors cursor-pointer'
            : 'inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-emerald-800 bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-md transition-colors cursor-pointer'
        }
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-emerald-600" />
        ) : (
          <Share2 className="w-3.5 h-3.5" />
        )}
        <span>{copied ? 'Copied' : 'Share'}</span>
      </button>

      {menuOpen && (
        <div
          role="menu"
          className={`absolute bottom-full ${
            align === 'left' ? 'left-0' : 'right-0'
          } mb-2 w-48 bg-white rounded-xl border border-emerald-200 shadow-xl py-1.5 z-30`}
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleCopyLink}
            className="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 flex items-center gap-2 cursor-pointer"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            )}
            <span>{copied ? 'Link Copied!' : 'Copy Service Link'}</span>
          </button>

          <a
            role="menuitem"
            href={whatsappShareHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 flex items-center gap-2"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Share on WhatsApp</span>
          </a>

          {canNativeShare && (
            <button
              type="button"
              role="menuitem"
              onClick={handleNativeShare}
              className="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 flex items-center gap-2 border-t border-slate-100 mt-1 pt-2 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>More Share Options…</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export const ServicesBento: React.FC<ServicesBentoProps> = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'compliance' | 'digital'>('all');
  const [expandedService, setExpandedService] = useState<ServiceItem | null>(null);

  // Open shared ?service=<id> or ?category=<cat> deep link directly in viewport
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedId = params.get('service');
    const sharedCat = params.get('category');

    if (sharedCat === 'compliance' || sharedCat === 'digital' || sharedCat === 'all') {
      setActiveCategory(sharedCat);
      applyCategorySeo(sharedCat);
    }

    if (sharedId) {
      const matched = SERVICES_DATA.find((s) => s.id === sharedId);
      if (matched) {
        setExpandedService(matched);
      }
    }
  }, []);

  // Lock background scroll, support Escape key, and sync service SEO tags when modal is open
  useEffect(() => {
    if (!expandedService) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const matchedCatalog = expandedService.catalogIds?.length
      ? CATALOG_SERVICES.find((c) => expandedService.catalogIds!.includes(c.id))
      : undefined;

    applySeoMetadata({
      title: expandedService.metaTitle,
      description: expandedService.metaDescription,
      keywords: expandedService.keywords,
      canonicalUrl: `${getCanonicalOrigin()}/?service=${encodeURIComponent(expandedService.id)}`,
      ogImage: matchedCatalog?.imagePath || expandedService.image,
      ogImageAlt: expandedService.title,
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [expandedService]);

  const handleCategoryChange = (cat: 'all' | 'compliance' | 'digital') => {
    setActiveCategory(cat);
    applyCategorySeo(cat);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (cat === 'all') {
        url.searchParams.delete('category');
      } else {
        url.searchParams.set('category', cat);
      }
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleCloseModal = () => {
    setExpandedService(null);
    applyCategorySeo(activeCategory);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('service')) {
        url.searchParams.delete('service');
        window.history.replaceState({}, '', url.toString());
      }
    }
  };

  const complianceServices = SERVICES_DATA.filter((s) => s.category === 'compliance');
  const digitalServices = SERVICES_DATA.filter(
    (s) => s.category === 'web' || s.category === 'automation'
  );

  const getCatalogPriceLabel = (service: ServiceItem): string | null => {
    if (!service.catalogIds || service.catalogIds.length === 0) return null;
    const matched = CATALOG_SERVICES.filter((c) => service.catalogIds!.includes(c.id));
    if (matched.length === 0) return null;
    const minPrice = Math.min(...matched.map((m) => m.price));
    const formatted = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(minPrice);
    return matched.length > 1 ? `From ${formatted}` : formatted;
  };

  const renderCard = (service: ServiceItem, idx: number, isWide = false) => {
    const priceLabel = getCatalogPriceLabel(service);
    return (
      <div
        key={service.id}
        className={`bg-white/95 rounded-xl border border-emerald-200/80 flex flex-col justify-between hover:border-emerald-400 hover:shadow-md transition-all group ${
          isWide ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
        }`}
      >
        <div className="relative w-full h-44 sm:h-48 overflow-hidden rounded-t-xl bg-emerald-950 border-b border-emerald-100">
          <img
            src={service.image}
            alt={service.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/20 to-transparent" />
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded text-[11px] font-semibold text-emerald-950 shadow-2xs">
            {service.highlight}
          </div>
          {priceLabel && (
            <div className="absolute top-3 right-3 bg-emerald-900/95 backdrop-blur-md px-2.5 py-1 rounded text-xs font-mono font-bold tabular-nums text-white border border-emerald-500/40 shadow-2xs">
              {priceLabel}
            </div>
          )}
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <div className="text-xs font-mono text-emerald-300">
              {String(idx + 1).padStart(2, '0')}.{' '}
              {service.category === 'compliance'
                ? 'Certification & Compliance'
                : service.category === 'web'
                ? 'Website Engineering'
                : 'Digital Marketing'}
            </div>
            <div className="text-base sm:text-lg font-bold leading-snug line-clamp-1">
              {service.title}
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                {service.category === 'compliance'
                  ? 'Statutory Certification'
                  : service.category === 'web'
                  ? 'E-Commerce & Web'
                  : 'Marketing Automation'}
              </span>
              <span className="text-[11px] font-medium text-slate-600 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded">
                {service.estimatedDays}
              </span>
            </div>

            <ul className="space-y-2 pt-1 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
              {service.shortDescPoints.map((point, pIdx) => (
                <li key={pIdx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setExpandedService(service)}
              className="text-xs font-semibold text-slate-700 hover:text-emerald-700 cursor-pointer flex items-center gap-1"
            >
              <span>View Full Scope & Checklist</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <ServiceShareButton service={service} priceLabel={priceLabel} variant="icon" />
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-md transition-colors cursor-pointer"
              >
                Inquire
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const expandedPriceLabel = expandedService ? getCatalogPriceLabel(expandedService) : null;

  return (
    <section
      id="services"
      className="py-14 sm:py-20 bg-emerald-50/70 backdrop-blur-md border-b border-emerald-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Header + Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
              1. Certifications First · 2. Website & Marketing Next
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-2">
              Business Certifications, Website Development & Marketing
            </h2>
            <p className="text-sm sm:text-base text-slate-700 mt-2">
              {(CATEGORY_SEO[activeCategory] || CATEGORY_SEO.all).metaDescription}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1 p-1 bg-white/95 rounded-lg border border-emerald-200/80 self-start lg:self-auto overflow-x-auto max-w-full shadow-2xs">
            {[
              { id: 'all', label: 'All Capabilities' },
              { id: 'compliance', label: 'Certifications & Compliances' },
              { id: 'digital', label: 'Website Dev & Marketing' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategoryChange(tab.id as 'all' | 'compliance' | 'digital')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-emerald-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-emerald-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* PART 1: Certifications & Statutory Compliances (Highlighted First) */}
        {(activeCategory === 'all' || activeCategory === 'compliance') && (
          <div id="compliances" className="space-y-5 scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-emerald-200/80">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    Statutory Certifications & Compliance Works
                  </h3>
                  <p className="text-xs text-slate-600">
                    {CATEGORY_SEO.compliance.metaDescription}
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-100/90 px-2.5 py-1 rounded border border-emerald-300/70 self-start sm:self-auto">
                Priority Step 01
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {complianceServices.map((service, idx) =>
                renderCard(service, idx, complianceServices.length === 5 && idx === 0)
              )}
            </div>
          </div>
        )}

        {/* PART 2: Website Development & Digital Marketing */}
        {(activeCategory === 'all' || activeCategory === 'digital') && (
          <div id="web-marketing" className="space-y-5 scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-emerald-200/80">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    Website Development & Digital Marketing
                  </h3>
                  <p className="text-xs text-slate-600">
                    {CATEGORY_SEO.digital.metaDescription}
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-slate-800 bg-white px-2.5 py-1 rounded border border-slate-300 self-start sm:self-auto">
                Growth Step 02
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {digitalServices.map((service, idx) =>
                renderCard(service, complianceServices.length + idx)
              )}
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal rendered via Portal directly into document.body so it always centers in the active viewport */}
      {expandedService &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                handleCloseModal();
              }
            }}
            className="fixed inset-0 z-50 bg-emerald-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-emerald-200 shadow-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-xs font-mono text-emerald-700 font-semibold">
                      Scope & Deliverable Specifications
                    </span>
                    {expandedPriceLabel && (
                      <span className="text-xs font-mono font-bold tabular-nums text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded">
                        {expandedPriceLabel}
                      </span>
                    )}
                  </div>
                  <h3 id="service-modal-title" className="text-xl font-bold text-slate-900">
                    {expandedService.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer shrink-0"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-xl overflow-hidden h-44 w-full border border-emerald-100 bg-emerald-950">
                <img
                  src={expandedService.image}
                  alt={expandedService.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Service Overview & Key Highlights
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {expandedService.fullDescPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {expandedService.id === 'tn-govt-tenders' && (
                <div className="bg-amber-50/90 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-amber-950 space-y-0.5">
                    <div className="font-bold">
                      Mandatory Class 3 DSC USB Token (Signing + Encryption) — Priced Separately (₹5,000)
                    </div>
                    <p className="text-amber-900/85">
                      Required for bidder authentication, document signing, and BoQ encryption on tntenders.gov.in. If you do not already hold a valid Class 3 Combo DSC, we issue and map it separately for ₹5,000.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const dsc = SERVICES_DATA.find((s) => s.id === 'dsc-token');
                      if (dsc) setExpandedService(dsc);
                    }}
                    className="px-3 py-1.5 text-xs font-semibold text-amber-950 bg-white hover:bg-amber-100 border border-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View DSC Token (₹5,000)
                  </button>
                </div>
              )}

              {/* Turnaround & Key Deliverables */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-200/70 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                    <FileCheck className="w-4 h-4 text-emerald-600" />
                    <span>Key Deliverables</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {expandedService.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-200/70 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    <span>Turnaround Timeline</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    {expandedService.estimatedDays}
                  </div>
                  <div className="text-xs text-slate-500">
                    Includes initial advisory, documentation review, portal submission, and government department liaison.
                  </div>
                </div>
              </div>

              {/* Required Documents */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Mandatory Client Documents Needed
                </div>
                <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl p-4">
                  <ul className="space-y-2 text-xs text-slate-700">
                    {expandedService.requiredDocs.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                <ServiceShareButton
                  service={expandedService}
                  priceLabel={expandedPriceLabel}
                  variant="button"
                  align="left"
                />

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const s = expandedService;
                      handleCloseModal();
                      onSelectService(s);
                    }}
                    className="px-5 py-2 text-xs font-bold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Proceed with this Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
