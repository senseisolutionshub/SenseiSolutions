export interface CatalogServiceItem {
  id: string;
  metaId: string;
  name: string;
  description: string;
  price: number;
  timeline: string;
  category: 'Certification' | 'Trade Cert' | 'Website & Marketing' | 'Subsidised Loan';
  imagePath: string;
  linkHash: string;
  availability: 'in stock';
  condition: 'new';
  brand: string;
  googleProductCategory: string;
  fbProductCategory: string;
}

export const CATALOG_SERVICES: CatalogServiceItem[] = [
  {
    id: 'fssai_state',
    metaId: 'SENSEI-FSSAI-STATE',
    name: 'FSSAI State License (FoSCoS & Blueprint)',
    description:
      'Complete FSSAI State Food Safety License filing via FoSCoS including FSMS plan, plant layout blueprint, Form-B preparation, and compliance advisory. Turnaround: 15-20 working days.',
    price: 7500,
    timeline: '15–20 Days',
    category: 'Certification',
    imagePath: '/catalog-images/food-processing-fssai.jpg',
    linkHash: '#compliances',
    availability: 'in stock',
    condition: 'new',
    brand: 'Sensei Solutions',
    googleProductCategory: 'Business & Industrial',
    fbProductCategory: 'business & industrial',
  },
  {
    id: 'fssai_basic',
    metaId: 'SENSEI-FSSAI-BASIC',
    name: 'FSSAI Basic Food Registration',
    description:
      'Official FSSAI Basic Registration (Form A) for micro food businesses, home kitchens, and startups with turnover up to Rs. 12 Lakhs per year. Turnaround: 3-5 working days.',
    price: 1800,
    timeline: '3–5 Days',
    category: 'Certification',
    imagePath: '/catalog-images/food-processing-fssai.jpg',
    linkHash: '#compliances',
    availability: 'in stock',
    condition: 'new',
    brand: 'Sensei Solutions',
    googleProductCategory: 'Business & Industrial',
    fbProductCategory: 'business & industrial',
  },
  {
    id: 'gst_reg',
    metaId: 'SENSEI-GST-REG',
    name: 'GSTIN Registration + 1 Mo Return Filing',
    description:
      'Complete GSTIN registration for proprietorships, partnerships, LLPs, and Pvt Ltd companies including HSN/SAC setup and 1-month initial return filing support. Turnaround: 3-5 working days.',
    price: 3000,
    timeline: '3–5 Days',
    category: 'Certification',
    imagePath: '/catalog-images/compliance-advisory.jpg',
    linkHash: '#compliances',
    availability: 'in stock',
    condition: 'new',
    brand: 'Sensei Solutions',
    googleProductCategory: 'Business & Industrial',
    fbProductCategory: 'business & industrial',
  },
  {
    id: 'udyam',
    metaId: 'SENSEI-UDYAM-MSME',
    name: 'Udyam (MSME) Govt Registration',
    description:
      'Official Ministry of MSME Udyam Registration Certificate with QR verification, NIC code classification, and priority sector loan eligibility. Turnaround: 1-2 working days.',
    price: 1200,
    timeline: '1–2 Days',
    category: 'Certification',
    imagePath: '/catalog-images/compliance-advisory.jpg',
    linkHash: '#compliances',
    availability: 'in stock',
    condition: 'new',
    brand: 'Sensei Solutions',
    googleProductCategory: 'Business & Industrial',
    fbProductCategory: 'business & industrial',
  },
  {
    id: 'dsc_token',
    metaId: 'SENSEI-DSC-CLASS3',
    name: 'Class 3 DSC USB Token (Signing + Encryption)',
    description:
      'CCA-licensed Class 3 Combo Digital Signature Certificate (Signing + Encryption) provisioned on a FIPS-compliant cryptographic USB hardware token. Legally valid under the IT Act, 2000 for secure electronic signing and encrypted data exchange across all Government portals (MCA, GST, Income Tax, EPFO, DGFT/IEC, GeM, e-Tendering & e-Procurement) as well as private and corporate online document authentication. Turnaround: 1-2 working days.',
    price: 5000,
    timeline: '1–2 Days',
    category: 'Certification',
    imagePath: '/catalog-images/dsc-usb-token.jpg',
    linkHash: '#compliances',
    availability: 'in stock',
    condition: 'new',
    brand: 'Sensei Solutions',
    googleProductCategory: 'Business & Industrial',
    fbProductCategory: 'business & industrial',
  },
  {
    id: 'iec',
    metaId: 'SENSEI-DGFT-IEC',
    name: 'Import Export Code (IEC) & DGFT Gate',
    description:
      'Official DGFT Import Export Code (IEC) registration with AD Code and export LUT advisory for international shipping and foreign trade. Turnaround: 2-3 working days.',
    price: 3500,
    timeline: '2–3 Days',
    category: 'Trade Cert',
    imagePath: '/catalog-images/compliance-advisory.jpg',
    linkHash: '#compliances',
    availability: 'in stock',
    condition: 'new',
    brand: 'Sensei Solutions',
    googleProductCategory: 'Business & Industrial',
    fbProductCategory: 'business & industrial',
  },
  {
    id: 'ecommerce',
    metaId: 'SENSEI-ECOM-WEB',
    name: 'Custom E-Commerce Store (UPI & Razorpay)',
    description:
      'Mobile-first custom e-commerce website and storefront integrated with Razorpay/Cashfree/UPI payments, product catalog, admin dashboard, and SSL hosting. Turnaround: 10-14 days.',
    price: 24000,
    timeline: '10–14 Days',
    category: 'Website & Marketing',
    imagePath: '/catalog-images/ecommerce-web-dev.jpg',
    linkHash: '#web-marketing',
    availability: 'in stock',
    condition: 'new',
    brand: 'Sensei Solutions',
    googleProductCategory: 'Business & Industrial',
    fbProductCategory: 'business & industrial',
  },
  {
    id: 'whatsapp_api',
    metaId: 'SENSEI-WA-API',
    name: 'WhatsApp Cloud API & Digital Marketing',
    description:
      'Meta-approved WhatsApp Cloud API setup, interactive product catalog integration, automated inquiry replies, broadcast templates, and local SEO setup. Turnaround: 3-5 working days.',
    price: 6500,
    timeline: '3–5 Days',
    category: 'Website & Marketing',
    imagePath: '/catalog-images/business-growth-advisory.jpg',
    linkHash: '#web-marketing',
    availability: 'in stock',
    condition: 'new',
    brand: 'Sensei Solutions',
    googleProductCategory: 'Business & Industrial',
    fbProductCategory: 'business & industrial',
  },
  {
    id: 'pmfme_pmegp',
    metaId: 'SENSEI-DPR-PMFME-PMEGP',
    name: 'PMFME / PMEGP Bankable DPR & Portal Filing',
    description:
      'Complete 5-year bankable Detailed Project Report (DPR), CMA data, and Central Govt portal filing for PMFME (35% subsidy) and PMEGP (15%-35% subsidy). Turnaround: 7-14 days.',
    price: 15000,
    timeline: '7–14 Days',
    category: 'Subsidised Loan',
    imagePath: '/catalog-images/food-processing-fssai.jpg',
    linkHash: '#loan-schemes',
    availability: 'in stock',
    condition: 'new',
    brand: 'Sensei Solutions',
    googleProductCategory: 'Business & Industrial',
    fbProductCategory: 'business & industrial',
  },
  {
    id: 'tn_needs_aabcs',
    metaId: 'SENSEI-DPR-NEEDS-AABCS',
    name: 'TN NEEDS / AABCS DPR, DIC & TIIC Liaison',
    description:
      'End-to-end Tamil Nadu State NEEDS (25% subsidy + 3% interest subvention) and AABCS (35% subsidy + 6% interest subvention) DPR, DIC/TIIC coordination. Turnaround: 10-15 days.',
    price: 15000,
    timeline: '10–15 Days',
    category: 'Subsidised Loan',
    imagePath: '/catalog-images/business-growth-advisory.jpg',
    linkHash: '#loan-schemes',
    availability: 'in stock',
    condition: 'new',
    brand: 'Sensei Solutions',
    googleProductCategory: 'Business & Industrial',
    fbProductCategory: 'business & industrial',
  },
  {
    id: 'tn_uyegp_mudra',
    metaId: 'SENSEI-DPR-UYEGP-MUDRA',
    name: 'TN UYEGP / MUDRA / CGTMSE Project Report',
    description:
      'Bank-ready project report and application support for Tamil Nadu UYEGP (25% subsidy), PMMY MUDRA (up to Rs. 20L), and CGTMSE collateral-free loans. Turnaround: 5-7 days.',
    price: 15000,
    timeline: '5–7 Days',
    category: 'Subsidised Loan',
    imagePath: '/catalog-images/compliance-advisory.jpg',
    linkHash: '#loan-schemes',
    availability: 'in stock',
    condition: 'new',
    brand: 'Sensei Solutions',
    googleProductCategory: 'Business & Industrial',
    fbProductCategory: 'business & industrial',
  },
];
