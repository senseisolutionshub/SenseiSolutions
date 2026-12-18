export interface SeoMetadataBlock {
  id: string;
  label: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  canonicalHash?: string;
}

export const SITE_SEO = {
  siteName: 'Sensei Solutions',
  tagline: 'Solutions, Guaranteed.',
  canonicalBase: 'https://senseisolutions.in',
  defaultTitle: 'Sensei Solutions | MSME Loans, Compliance & Web Growth',
  defaultDescription:
    'Launch and grow with Sensei Solutions: FSSAI, GST, Udyam, DSC, TN Govt e-Tenders, PMFME & NEEDS loan DPRs, custom e-commerce stores, and WhatsApp API.',
  ogImage: 'https://senseisolutions.in/og-image.jpg',
  ogImageAlt: 'Sensei Solutions — MSME Loan Subsidies, Statutory Compliance & Digital Growth',
  phone: '+91-82484-33141',
  email: 'solutionsbysensei@gmail.com',
  address: {
    streetAddress:
      'Shop No. 1, Poomalai Vaniga Valagam, Velur Road (Opp. to Tiruchengode Town Police Station)',
    addressLocality: 'Tiruchengode',
    addressRegion: 'Tamil Nadu',
    postalCode: '637211',
    addressCountry: 'IN',
  },
  socialProfiles: [
    'https://www.facebook.com/senseisolutions1',
    'https://www.instagram.com/senseisolutions_',
    'https://www.threads.com/@senseisolutions_',
    'https://x.com/senseisolution',
    'https://www.youtube.com/@senseisolutions1',
  ],
  keywords: [
    'Sensei Solutions',
    'Tiruchengode business consultant',
    'Tamil Nadu MSME subsidy',
    'PMFME DPR consultant',
    'PMEGP loan consultant',
    'TN NEEDS scheme',
    'AABCS scheme Tamil Nadu',
    'FSSAI license registration',
    'GST registration Tiruchengode',
    'Udyam MSME certificate',
    'Class 3 DSC USB token',
    'Tamil Nadu Govt e-Tenders',
    'tntenders.gov.in bid filing',
    'custom ecommerce website India',
    'WhatsApp Cloud API setup',
  ],
};

export const CATEGORY_SEO: Record<string, SeoMetadataBlock> = {
  all: {
    id: 'all',
    label: 'All Capabilities',
    metaTitle: 'Business Compliance, Tenders & Growth | Sensei Solutions',
    metaDescription:
      'End-to-end FSSAI, GST, Udyam, Class 3 DSC, TN e-Tenders, custom e-commerce websites, WhatsApp API, and subsidised MSME loan advisory across Tamil Nadu & India.',
    keywords: [
      'business compliance Tamil Nadu',
      'FSSAI GST Udyam registration',
      'TN Govt e-tenders',
      'ecommerce development India',
      'MSME subsidy advisory',
    ],
    canonicalHash: '#services',
  },
  compliance: {
    id: 'compliance',
    label: 'Certifications & Compliances',
    metaTitle: 'FSSAI, GST, Udyam, DSC & TN e-Tenders | Sensei Solutions',
    metaDescription:
      'Get FSSAI, GSTIN filing, Udyam MSME, DGFT IEC, Trademark, ISO, Class 3 DSC USB tokens, and Tamil Nadu Govt e-Tender bid filing with guaranteed accuracy.',
    keywords: [
      'FSSAI license',
      'GST registration',
      'Udyam MSME',
      'DGFT IEC',
      'Trademark ISO registration',
      'Class 3 DSC USB token',
      'TN Govt e-Tenders',
    ],
    canonicalHash: '#compliances',
  },
  digital: {
    id: 'digital',
    label: 'Website Development & Digital Marketing',
    metaTitle: 'E-Commerce Websites & WhatsApp Marketing | Sensei Solutions',
    metaDescription:
      'Scale online sales with fast UPI-enabled custom e-commerce stores, Meta WhatsApp Cloud API automation, product catalogs, and local Google Business SEO.',
    keywords: [
      'ecommerce website development',
      'Razorpay UPI store',
      'WhatsApp Cloud API',
      'Google Business Profile SEO',
    ],
    canonicalHash: '#web-marketing',
  },
  web: {
    id: 'web',
    label: 'Custom E-Commerce & Web Engineering',
    metaTitle: 'Custom E-Commerce & Web Development | Sensei Solutions',
    metaDescription:
      'Launch high-speed mobile e-commerce websites with Razorpay, Cashfree, UPI gateways, zero platform commissions, inventory control, and automated shipping sync.',
    keywords: [
      'custom ecommerce website',
      'UPI payment gateway integration',
      'zero commission online store',
      'D2C website India',
    ],
    canonicalHash: '#web-marketing',
  },
  automation: {
    id: 'automation',
    label: 'WhatsApp Cloud API & Digital Marketing',
    metaTitle: 'WhatsApp Cloud API & Local SEO Growth | Sensei Solutions',
    metaDescription:
      'Automate customer replies and sales with Meta WhatsApp Cloud API, interactive product catalogs, verified broadcasts, CRM lead sync, and Google Business SEO.',
    keywords: [
      'WhatsApp Cloud API',
      'WhatsApp product catalog',
      'Meta Business verification',
      'local SEO Tamil Nadu',
    ],
    canonicalHash: '#web-marketing',
  },
  schemes: {
    id: 'schemes',
    label: 'Subsidised Government Loan Schemes',
    metaTitle: 'PMFME, PMEGP, NEEDS & AABCS Loan DPRs | Sensei Solutions',
    metaDescription:
      'Claim 25%–35% govt subsidies via PMFME, PMEGP, TN NEEDS, AABCS, UYEGP & MUDRA with bankable 5-year DPRs, DIC/TIIC coordination, and instant subsidy calculators.',
    keywords: [
      'PMFME 35% subsidy',
      'PMEGP loan DPR',
      'TN NEEDS scheme',
      'Annal Ambedkar AABCS scheme',
      'UYEGP loan',
      'MUDRA CGTMSE loan',
    ],
    canonicalHash: '#loan-schemes',
  },
};
