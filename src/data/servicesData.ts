import complianceAdvisoryImg from '../assets/images/compliance_advisory_1794337888343.jpg';
import dscUsbTokenImg from '../assets/images/dsc_usb_token_1797308694782.jpg';
import ecommerceWebDevImg from '../assets/images/ecommerce_web_dev_1794337888847.jpg';
import foodProcessingImg from '../assets/images/food_processing_pmfme_1794337887254.jpg';
import heroBusinessGrowthImg from '../assets/images/hero_business_growth_1794337886858.jpg';

export interface ServiceItem {
  id: string;
  catalogIds?: string[];
  category: 'schemes' | 'compliance' | 'web' | 'automation';
  title: string;
  shortDesc: string;
  fullDesc: string;
  highlight: string;
  benefits: string[];
  deliverables: string[];
  estimatedDays: string;
  requiredDocs: string[];
  image: string;
}

export interface LoanScheme {
  id: string;
  acronym: string;
  fullName: string;
  level: 'central' | 'tamilnadu';
  authority: string;
  subsidyHeadline: string;
  maxSubsidy: string;
  projectCostRange: string;
  interestBenefit: string;
  promoterMargin: string;
  targetGroup: string;
  sectors: string[];
  summary: string;
  keyDocs: string[];
  calculatorId?: 'pmfme' | 'pmegp' | 'needs' | 'aabcs' | 'uyegp' | 'tn_msme';
}

export const LOAN_SCHEMES_DATA: LoanScheme[] = [
  {
    id: 'pmfme',
    acronym: 'PMFME',
    fullName: 'Pradhan Mantri Formalisation of Micro Food Processing Enterprises',
    level: 'central',
    authority: 'Ministry of Food Processing Industries (MoFPI)',
    subsidyHeadline: '35% Credit-Linked Capital Subsidy',
    maxSubsidy: 'Up to ₹10 Lakhs',
    projectCostRange: '₹2 Lakhs – ₹35+ Lakhs',
    interestBenefit: 'Standard MSME Term Loan (CGTMSE eligible)',
    promoterMargin: '10% Minimum',
    targetGroup: 'Individuals, Proprietorships, Partnerships, SHGs, FPOs & Cooperatives',
    sectors: ['Food Processing', 'Spices & Masala', 'Edible Oil', 'Bakery & Dairy', 'Grain Milling'],
    summary:
      'Flagship Central Govt scheme offering 35% capital subsidy on plant, machinery, and technical civil works for new or upgrading micro food processing units.',
    keyDocs: [
      'Aadhaar, PAN & Udyam Registration',
      'GST-verified Machinery Quotations',
      'Land / Lease Agreement (Min 3 yrs) & Electricity Bill',
      'Bankable DPR & 6-Month Bank Statement',
    ],
    calculatorId: 'pmfme',
  },
  {
    id: 'pmegp',
    acronym: 'PMEGP',
    fullName: "Prime Minister's Employment Generation Programme",
    level: 'central',
    authority: 'KVIC / Coir Board / DIC (Ministry of MSME)',
    subsidyHeadline: '15% to 35% Margin Money Subsidy',
    maxSubsidy: 'Up to ₹17.5 Lakhs (Mfg)',
    projectCostRange: 'Up to ₹50L (Mfg) / ₹20L (Service)',
    interestBenefit: 'Collateral-free up to ₹10L–₹25L under CGTMSE',
    promoterMargin: '10% (General) / 5% (Special)',
    targetGroup: 'Any individual above 18 yrs (8th pass for >₹10L Mfg / >₹5L Service); SHGs & Societies',
    sectors: ['Manufacturing', 'Agro & Food', 'Textiles', 'Engineering', 'Service Units'],
    summary:
      'Pan-India credit-linked subsidy for setting up new micro enterprises. Offers 35% (Rural Special), 25% (Rural General / Urban Special), or 15% (Urban General) margin money subsidy.',
    keyDocs: [
      'Aadhaar, PAN & Educational Qualification Certificate',
      'Caste / Special Category Certificate (if applicable)',
      'Rural Area Certificate (for 25%/35% Rural Subsidy)',
      'Detailed Project Report (DPR) & Machinery Quotes',
    ],
    calculatorId: 'pmegp',
  },
  {
    id: 'needs',
    acronym: 'NEEDS',
    fullName: 'New Entrepreneur-cum-Enterprise Development Scheme',
    level: 'tamilnadu',
    authority: 'MSME Department, Govt. of Tamil Nadu (DIC / TIIC)',
    subsidyHeadline: '25% Capital Subsidy + 3% Interest Subvention',
    maxSubsidy: 'Up to ₹75 Lakhs',
    projectCostRange: '₹10 Lakhs – ₹5 Crores',
    interestBenefit: '3% Back-ended Interest Subvention for entire tenure',
    promoterMargin: '10% (General) / 5% (Special)',
    targetGroup: 'First-gen educated youth in TN (Age 21–35 General; 21–45 Women, SC/ST, BC/MBC, Minorities)',
    sectors: ['Manufacturing', 'Food Processing', 'Packaging', 'Cold Storage', 'Eligible Services'],
    summary:
      'Premier Tamil Nadu State scheme for educated first-generation entrepreneurs establishing high-value manufacturing or service units with 25% subsidy up to ₹75L and 3% interest rebate.',
    keyDocs: [
      'TN Nativity / Residence Proof & Degree/Diploma/ITI Certificate',
      'First-Generation Entrepreneur Declaration',
      'Detailed Project Report (DPR) & Land/Building Lease',
      'Community Certificate (for 5% margin & age relaxation)',
    ],
    calculatorId: 'needs',
  },
  {
    id: 'aabcs',
    acronym: 'AABCS',
    fullName: 'Annal Ambedkar Business Champions Scheme',
    level: 'tamilnadu',
    authority: 'MSME Department, Govt. of Tamil Nadu (DIC / TIIC)',
    subsidyHeadline: '35% Capital Subsidy + 6% Interest Subvention',
    maxSubsidy: 'Up to ₹1.50 Crore',
    projectCostRange: 'Up to ₹5+ Crores (Subsidy up to ₹1.50 Cr)',
    interestBenefit: '6% Interest Subvention on Bank Term Loan',
    promoterMargin: 'Zero / Minimal Promoter Margin Support',
    targetGroup: 'SC & ST Entrepreneurs in Tamil Nadu (Individuals, Partnerships & Companies)',
    sectors: ['Manufacturing', 'Industrial Units', 'Agro Processing', 'Logistics & Services', 'Trading (eligible)'],
    summary:
      'Transformative Tamil Nadu flagship scheme exclusively empowering SC/ST entrepreneurs with 35% capital subsidy up to ₹1.50 Crore plus a steep 6% interest subvention.',
    keyDocs: [
      'Valid SC / ST Community Certificate (Tamil Nadu)',
      'Aadhaar, PAN, Udyam & Entity Incorporation Docs',
      'Detailed Project Report (DPR) & Machinery Quotations',
      'Premises Ownership / Long-Term Lease Deed',
    ],
    calculatorId: 'aabcs',
  },
  {
    id: 'uyegp',
    acronym: 'UYEGP',
    fullName: 'Unemployed Youth Employment Generation Programme',
    level: 'tamilnadu',
    authority: 'MSME Department, Govt. of Tamil Nadu (DIC)',
    subsidyHeadline: '25% State Capital Subsidy',
    maxSubsidy: 'Up to ₹3.75 Lakhs',
    projectCostRange: 'Up to ₹15L (Mfg) / ₹5L (Service/Trade)',
    interestBenefit: 'Priority Sector Lending with Low Margin',
    promoterMargin: '10% (General) / 5% (Special)',
    targetGroup: 'Unemployed youth in Tamil Nadu (8th Std pass, Age 18–35 General; up to 45 Special)',
    sectors: ['Small Manufacturing', 'Retail & Trading', 'Tailoring & Textiles', 'Service Centers', 'Food Units'],
    summary:
      'Accessible Tamil Nadu State scheme for micro businesses, retail, and small service/manufacturing units up to ₹15 Lakhs with 25% back-ended subsidy.',
    keyDocs: [
      'Aadhaar, Ration Card / TN Residence Proof (min 3 yrs)',
      '8th Pass Transfer Certificate / Marksheet',
      'Family Income Certificate (under ₹8 Lakhs/yr)',
      'Project Report & Vendor Quotations',
    ],
    calculatorId: 'uyegp',
  },
  {
    id: 'tn-msme-capital',
    acronym: 'TN MSME Subsidy',
    fullName: 'Tamil Nadu MSME 25% Capital Subsidy & Power Tariff Rebate',
    level: 'tamilnadu',
    authority: 'Dept. of Industries & Commerce / TANSIDCO / TIIC',
    subsidyHeadline: '25% Plant & Machinery Subsidy + 20% Power Rebate',
    maxSubsidy: 'Up to ₹1.50 Crore',
    projectCostRange: 'Micro, Small & Medium Manufacturing Units',
    interestBenefit: '5% Back-ended Interest Subsidy + 20% LTPT Power Subsidy (36 mos)',
    promoterMargin: 'Applicable on Bank-Financed & Self-Financed Capex',
    targetGroup: 'Registered Micro, Small & Medium Manufacturing Enterprises in Tamil Nadu',
    sectors: ['All Manufacturing', 'EV & Auto Components', 'Textiles', 'Food & Agro', 'Pharma & Packaging'],
    summary:
      'State industrial incentive offering 25% subsidy on eligible Plant & Machinery (across thrust sectors & backward blocks), LTPT electricity rebate, and generator/stamp duty concessions.',
    keyDocs: [
      'Udyam Certificate & Factory / PCB Consent',
      'Term Loan Sanction Letter & Chartered Engineer Valuation',
      'Machinery Tax Invoices & Bank Payment Proofs',
      'Commencement of Commercial Production Certificate',
    ],
    calculatorId: 'tn_msme',
  },
  {
    id: 'kkt',
    acronym: 'Kalaignar Kaivinai',
    fullName: 'Kalaignar Kaivinai Thittam (TN Artisan Scheme)',
    level: 'tamilnadu',
    authority: 'MSME Department, Govt. of Tamil Nadu',
    subsidyHeadline: '25% Subsidy + 5% Interest Subvention',
    maxSubsidy: 'Up to ₹50,000',
    projectCostRange: 'Loans up to ₹3 Lakhs',
    interestBenefit: '5% Interest Subvention + Free Skill Training',
    promoterMargin: 'Minimal / No Collateral Required',
    targetGroup: 'Artisans & craftspeople in Tamil Nadu across 25+ traditional & modern trades (Age 35+)',
    sectors: ['Carpentry & Woodwork', 'Pottery & Ceramics', 'Tailoring & Handloom', 'Blacksmith & Metal', 'Traditional Crafts'],
    summary:
      'Tamil Nadu state scheme supporting skilled artisans with working capital and machinery loans up to ₹3 Lakhs, 25% capital subsidy, and 5% interest subvention.',
    keyDocs: [
      'Aadhaar, TN Ration Card & Bank Passbook',
      'Artisan Trade Declaration / Experience Proof',
      'Passport Photo & Tool/Equipment Estimate',
    ],
  },
  {
    id: 'mudra',
    acronym: 'PMMY (MUDRA)',
    fullName: 'Pradhan Mantri MUDRA Yojana (Shishu, Kishore, Tarun & Tarun Plus)',
    level: 'central',
    authority: 'MUDRA / Dept. of Financial Services, Govt. of India',
    subsidyHeadline: '100% Collateral-Free Business Loans',
    maxSubsidy: 'Up to ₹20 Lakhs Loan (Tarun Plus)',
    projectCostRange: 'Shishu ≤₹50K | Kishore ≤₹5L | Tarun ≤₹10L | Plus ≤₹20L',
    interestBenefit: 'No Collateral / Third-Party Guarantee Required',
    promoterMargin: 'Nil for Shishu; 10%–15% for higher slabs',
    targetGroup: 'Non-corporate small businesses, traders, shopkeepers, manufacturers & service providers',
    sectors: ['Retail & Wholesale', 'Small Manufacturing', 'Transport & Logistics', 'Food & Catering', 'Salons & Clinics'],
    summary:
      'Fast-track collateral-free term loans and working capital limits from PSU, private banks, and NBFCs for micro and small businesses across India.',
    keyDocs: [
      'KYC (Aadhaar, PAN) & Udyam Registration',
      'Last 6–12 Months Bank Statement',
      'CMA Data / Projected Financial Statements & Quotation',
    ],
  },
  {
    id: 'cgtmse',
    acronym: 'CGTMSE',
    fullName: 'Credit Guarantee Fund Trust for Micro & Small Enterprises',
    level: 'central',
    authority: 'Ministry of MSME & SIDBI',
    subsidyHeadline: '75%–85% Guarantee Cover (Zero Collateral)',
    maxSubsidy: 'Loans up to ₹5 Crore (up to ₹10 Cr revised)',
    projectCostRange: '₹10 Lakhs – ₹5 Crores+',
    interestBenefit: 'Unlocks Term Loans & CC/OD without Property Mortgage',
    promoterMargin: '10%–25% as per Bank Appraisal',
    targetGroup: 'New & existing Micro and Small Enterprises in manufacturing, services & retail',
    sectors: ['Manufacturing', 'IT & Services', 'E-Commerce', 'Food Processing', 'Healthcare & Labs'],
    summary:
      'Enables MSMEs without immovable property collateral to raise substantial bank Term Loans and Cash Credit limits backed by SIDBI/Govt of India guarantee.',
    keyDocs: [
      'Udyam Registration & GSTIN (if applicable)',
      'Detailed Project Report (DPR) & 3-Year Financials / ITR',
      'Machinery Quotes & Working Capital Assessment (CMA)',
    ],
  },
  {
    id: 'standup-india',
    acronym: 'Stand-Up India',
    fullName: 'Stand-Up India Greenfield Enterprise Loan Scheme',
    level: 'central',
    authority: 'SIDBI & Dept. of Financial Services, Govt. of India',
    subsidyHeadline: 'Composite Greenfield Loans (Term + WC)',
    maxSubsidy: '₹10 Lakhs to ₹1 Crore Loan',
    projectCostRange: '₹12 Lakhs – ₹1.20 Crore+',
    interestBenefit: 'Concessional Rate (Base Rate + Max 3%) & 7-Yr Tenure',
    promoterMargin: '10% Minimum (can converge with State Subsidies)',
    targetGroup: 'SC / ST and Women Entrepreneurs setting up a new (greenfield) venture',
    sectors: ['Manufacturing', 'Services', 'Agri-Allied Activities', 'Trading'],
    summary:
      'Facilitates bank loans between ₹10 Lakhs and ₹1 Crore to at least one SC/ST and one Woman borrower per bank branch for greenfield enterprises.',
    keyDocs: [
      'Aadhaar, PAN & SC/ST Certificate (if applicable)',
      'Greenfield Project Report (DPR) & Udyam Certificate',
      'Premises Lease/Sale Deed & Machinery Quotations',
    ],
  },
  {
    id: 'pm-vishwakarma',
    acronym: 'PM Vishwakarma',
    fullName: 'PM Vishwakarma Kaushal Samman Yojana',
    level: 'central',
    authority: 'Ministry of MSME, Govt. of India',
    subsidyHeadline: '5% Concessional Loan + ₹15,000 Toolkit Grant',
    maxSubsidy: '₹3 Lakhs Loan @ 5% Fixed Interest',
    projectCostRange: '₹1 Lakh (1st Tranche) + ₹2 Lakhs (2nd Tranche)',
    interestBenefit: 'Fixed 5% Interest Rate (8% GoI Subvention)',
    promoterMargin: 'Zero Collateral & Zero Margin',
    targetGroup: 'Traditional artisans & craftspeople in 18 notified trades',
    sectors: ['Carpentry', 'Goldsmith', 'Blacksmith', 'Pottery', 'Tailoring', 'Masonry & Basketry'],
    summary:
      'Collateral-free enterprise credit at 5% interest along with official PM Vishwakarma Certificate, skill upgradation stipend, and ₹15,000 toolkit e-voucher.',
    keyDocs: [
      'Aadhaar linked to Mobile Number',
      'Ration Card / Family ID & Bank Account',
      'Artisan Trade Verification via Panchayat / ULB',
    ],
  },
  {
    id: 'aif-nabard',
    acronym: 'AIF / NABARD',
    fullName: 'Agriculture Infrastructure Fund & NABARD Post-Harvest Schemes',
    level: 'central',
    authority: 'Ministry of Agriculture & NABARD',
    subsidyHeadline: '3% Interest Subvention + CGTMSE Coverage',
    maxSubsidy: 'Subvention on Loans up to ₹2 Crore',
    projectCostRange: '₹10 Lakhs – ₹5+ Crores',
    interestBenefit: '3% p.a. Interest Subvention for up to 7 Years',
    promoterMargin: '10%–20% (Converges with PMFME / State Subsidies)',
    targetGroup: 'Agri-entrepreneurs, FPOs, Cooperatives, Startups & Individual Units',
    sectors: ['Cold Storage & Ripening', 'Warehousing & Silos', 'Sorting & Grading', 'Primary Processing', 'Supply Chain'],
    summary:
      'Medium-to-long term debt financing for post-harvest management infrastructure and community farming assets with 3% interest subvention and credit guarantee.',
    keyDocs: [
      'Bankable DPR & Technical Feasibility Layout',
      'Land Ownership / Registered Long-Term Lease',
      'Vendor Quotes & Entity KYC Documents',
    ],
  },
  {
    id: 'tahdco',
    acronym: 'TAHDCO',
    fullName: 'TAHDCO Entrepreneur Development & Economic Assistance',
    level: 'tamilnadu',
    authority: 'Tamil Nadu Adi Dravidar Housing & Development Corp.',
    subsidyHeadline: '30% Front/Back-End Subsidy',
    maxSubsidy: 'Up to ₹2.25 Lakhs – ₹3+ Lakhs',
    projectCostRange: 'Up to ₹10 Lakhs+ (EDP / Youth / Self-Employment)',
    interestBenefit: 'Low Margin (5%) & Bank Tie-up Facilitation',
    promoterMargin: '5% Beneficiary Contribution',
    targetGroup: 'SC & ST Entrepreneurs residing in Tamil Nadu (Age 18–55)',
    sectors: ['Retail & Trade', 'Transport Vehicles', 'Agri & Dairy', 'Small Workshops', 'Service Enterprises'],
    summary:
      'Tamil Nadu state corporation financing SC/ST entrepreneurs with 30% capital subsidy for self-employment, commercial vehicles, and micro industries.',
    keyDocs: [
      'TN SC/ST Community & Income Certificate',
      'Aadhaar, Ration Card & Driving License (if transport)',
      'Project Cost Estimate / Proforma Invoice',
    ],
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'fssai-licensing',
    catalogIds: ['fssai_basic', 'fssai_state'],
    category: 'compliance',
    title: 'FSSAI Food Safety Licensing & FoSCoS',
    shortDesc: 'Basic Registration, State License, and Central FSSAI License for food manufacturers, cloud kitchens, and traders.',
    fullDesc: 'Complete food regulatory certification under the Food Safety and Standards Authority of India (FSSAI). We analyze your production capacity, premises, and distribution reach to secure the appropriate license tier without rejections or prolonged delays.',
    highlight: '100% FoSCoS Approval Guarantee',
    benefits: [
      'Mandatory legal compliance preventing hefty fines up to ₹5 Lakhs',
      'Essential for selling on Swiggy, Zomato, Amazon, Blinkit, and retail stores',
      'Guidance on food lab testing, water testing, and recall plans',
      'Annual return filing and inspection readiness advisory'
    ],
    deliverables: [
      'FSSAI 14-Digit Registration or License Certificate',
      'Food Safety Management System (FSMS) Plan & Blueprint Layout',
      'Form-B, Nominee Declaration & Water Test Compliance',
      'Product Category Classification & FoSCoS Portal Submission'
    ],
    estimatedDays: '3–7 Days (Registration) / 15–25 Days (State/Central License)',
    requiredDocs: [
      'Photo ID & Address Proof of Authorized Signatory',
      'Proof of Premises (Rent Agreement + Electricity Bill + NOC)',
      'List of Food Categories / Products to be manufactured',
      'Plant Layout Drawing & Equipment List with horsepower'
    ],
    image: foodProcessingImg
  },
  {
    id: 'gst-compliance',
    catalogIds: ['gst_reg'],
    category: 'compliance',
    title: 'GST Registration & Return Advisory',
    shortDesc: 'New GSTIN registration, LUT for exporters, monthly GSTR-1 / 3B filing, and input tax credit (ITC) reconciliation.',
    fullDesc: 'Seamless Goods and Services Tax (GST) registration and ongoing advisory for proprietorships, partnerships, LLPs, and Private Limited companies. Ensure continuous compliance, avoid interest penalties, and maximize legitimate ITC claims.',
    highlight: 'Hassle-Free GSTIN within 3–5 Days',
    benefits: [
      'Legal authorization to sell goods and services across state borders',
      'Crucial for opening current bank accounts and payment gateways',
      'Zero-rated export benefits via LUT (Letter of Undertaking)',
      'Accurate reconciliation preventing supplier default mismatches'
    ],
    deliverables: [
      'Official GSTIN Certificate with Trade Name',
      'GST Portal Credentials & Digital Signature Setup',
      'Quarterly / Monthly Filing Schedule & Invoice Formatting',
      'Free 1-Month Initial Filing Support'
    ],
    estimatedDays: '3–5 Working Days',
    requiredDocs: [
      'PAN Card of Business / Proprietor',
      'Aadhaar Card of Promoter',
      'Cancelled Cheque / Bank Statement with IFSC',
      'Electricity Bill + Rent Agreement / Property Tax Receipt'
    ],
    image: complianceAdvisoryImg
  },
  {
    id: 'udyam-msme',
    catalogIds: ['udyam', 'iec'],
    category: 'compliance',
    title: 'Udyam (MSME), IEC & Trade Licenses',
    shortDesc: 'Instant Udyam MSME certification, DGFT Import Export Code (IEC), Shop & Establishment, and priority sector eligibility.',
    fullDesc: 'Establish your legal MSME status and international trade credentials within days. Udyam certification unlocks 50% trademark fee rebates, delayed payment protection via Samadhaan, and eligibility for Central & Tamil Nadu government schemes, alongside DGFT IEC for global exports.',
    highlight: 'Essential Foundation for All Businesses',
    benefits: [
      'Official MSME Udyam Certificate with QR verification in 1–2 days',
      'DGFT Import Export Code (IEC) for shipping & foreign remittance',
      '50% government subsidy on Trademark & Patent registration fees',
      'Delayed payment protection under MSME Act & power concessions'
    ],
    deliverables: [
      'Official Ministry of MSME Udyam Certificate with QR Code',
      'NIC Code Classification (National Industrial Classification)',
      'Import Export Code (IEC) from DGFT & AD Code Guidance',
      'Shop & Establishment / Trade License Filing Support'
    ],
    estimatedDays: '1–3 Working Days',
    requiredDocs: [
      'Aadhaar linked with mobile phone',
      'PAN Card of Applicant / Entity',
      'Bank Account Number and IFSC Code',
      'Basic investment & business activity details'
    ],
    image: complianceAdvisoryImg
  },
  {
    id: 'trademark-iso',
    category: 'compliance',
    title: 'Trademark, ISO & Company Incorporation',
    shortDesc: 'Brand name & logo Trademark (TM) filing, ISO 9001/22000/HACCP certification, and Proprietorship / Partnership / Pvt Ltd setup.',
    fullDesc: 'Protect your brand identity and build enterprise credibility with Trademark registration across all 45 Nice classes, ISO quality & food-safety certifications (ISO 9001, ISO 22000, GMP), and seamless entity registration including Partnership Deeds, LLP, and Private Limited incorporation.',
    highlight: '50% Govt Fee Rebate for MSMEs',
    benefits: [
      'Legal ownership & nationwide protection for your brand name and logo',
      '50% statutory fee reduction on Trademark filing via Udyam MSME',
      'ISO 9001 & ISO 22000 certification for B2B tenders and retail chains',
      'Complete MCA / Registrar filing for Pvt Ltd, LLP, and Partnership firms'
    ],
    deliverables: [
      'Comprehensive Trademark Availability & Conflict Search Report',
      'TM-A Filing Receipt (instant ™ symbol usage authorization)',
      'Accredited ISO Certificate & Quality Manual Documentation',
      'PAN, TAN, MOA/AOA or Partnership Deed Drafting'
    ],
    estimatedDays: '2–5 Working Days (TM / Incorporation)',
    requiredDocs: [
      'Brand Name, Logo Artwork & Business Activity Description',
      'Udyam MSME Certificate (for 50% TM fee rebate)',
      'Promoter Aadhaar, PAN & Address Proof',
      'Signed Power of Attorney (Form TM-48)'
    ],
    image: complianceAdvisoryImg
  },
  {
    id: 'dsc-token',
    catalogIds: ['dsc_token'],
    category: 'compliance',
    title: 'Class 3 DSC USB Token (Signing + Encryption)',
    shortDesc: 'FIPS-compliant Class 3 Combo Digital Signature Certificate USB token supporting both Signing and Encryption across all government and private online portals.',
    fullDesc: 'Acquire a CCA-licensed Class 3 Combo Digital Signature Certificate (Signing + Encryption) provisioned on a tamper-resistant FIPS-compliant cryptographic USB hardware token. Legally recognized under the Information Technology Act, 2000, this single unified token authorizes legally binding electronic signatures and end-to-end encrypted data transmission across all Government portals—including MCA, GST, Income Tax, EPFO, DGFT/IEC, GeM, and e-Tendering—as well as private and corporate online document signing, PDF authentication, and banking compliance.',
    highlight: 'Class 3 Combo · Signing & Encryption',
    benefits: [
      'Dual-purpose Class 3 Combo certificate supporting both Digital Signing and End-to-End Encryption',
      'Accepted across all Government portals: MCA, GST, Income Tax, EPFO, DGFT/IEC, GeM & e-Tendering',
      'Valid for private & corporate online signing: PDF contracts, invoices, board filings & legal deeds',
      'Delivered on a FIPS-compliant cryptographic USB hardware token with fast paperless video eKYC'
    ],
    deliverables: [
      'Class 3 Combo DSC (Digital Signing + Data Encryption Certificate)',
      'FIPS-Compliant Cryptographic USB Hardware Token (Plug & Play)',
      'Paperless Aadhaar / PAN Video eKYC Approval & CCA Issuance',
      'Token Driver Setup & Portal Registration Support (GST / MCA / e-Tender)'
    ],
    estimatedDays: '1–2 Working Days',
    requiredDocs: [
      'PAN Card & Aadhaar Card of Authorized Signatory',
      'Active Mobile Number & Official Email Address for OTP Verification',
      '20-Second Paperless Video eKYC Verification via Smartphone',
      'Organization Proof (GSTIN / Udyam / Incorporation Cert) for Organization DSC'
    ],
    image: dscUsbTokenImg
  },
  {
    id: 'ecommerce-web',
    catalogIds: ['ecommerce'],
    category: 'web',
    title: 'Custom E-Commerce & Business Websites',
    shortDesc: 'Ultra-fast, mobile-responsive custom websites and e-commerce stores integrated with Razorpay, Cashfree & UPI.',
    fullDesc: 'We build high-converting digital storefronts tailored to Indian consumer habits. Optimized for blazing-fast mobile load times, instant UPI checkout, inventory management, and automated shipping sync with Shiprocket, Delhivery, and India Post.',
    highlight: 'Instant UPI & Payment Gateway Integration',
    benefits: [
      'Lightning-fast page load times under 1.2s for maximum conversions',
      'Zero monthly platform commissions when hosted independently',
      'Integrated with Indian payment gateways: Razorpay, PhonePe, Cashfree, UPI',
      'Automated WhatsApp order confirmation and delivery status notifications'
    ],
    deliverables: [
      'Modern Responsive Web Application (Desktop & Mobile)',
      'Integrated Payment Gateway (Cards, UPI, NetBanking, COD)',
      'Product Catalog Management & Inventory Admin Dashboard',
      '1 Year High-Speed Cloud Hosting & SSL Certificate Setup'
    ],
    estimatedDays: '7–14 Days',
    requiredDocs: [
      'Product images and descriptions',
      'Company logo and brand color preferences',
      'Business bank account for payment gateway verification',
      'Contact details and legal policies (Refund, Privacy, Terms)'
    ],
    image: ecommerceWebDevImg
  },
  {
    id: 'whatsapp-automation',
    catalogIds: ['whatsapp_api'],
    category: 'automation',
    title: 'WhatsApp Cloud API & Digital Marketing',
    shortDesc: 'Automated WhatsApp product catalogs, verified broadcast campaigns, SEO & Google Business Profile growth.',
    fullDesc: 'Harness India’s most influential communication and discovery channels. We set up Meta-approved WhatsApp Cloud API, build conversational auto-responders for customer inquiries, showcase your interactive product catalog, and optimize local SEO & Google Business Profiles for consistent inbound leads.',
    highlight: '98% Open Rate Marketing Engine',
    benefits: [
      'Automate 80% of routine customer pricing and catalog inquiries',
      'Verified Meta Business Account with high-throughput broadcast limits',
      'Google Business Profile & SEO setup for high-intent local search traffic',
      'Sync incoming leads directly to Google Sheets or CRM'
    ],
    deliverables: [
      'WhatsApp Business API Account Configuration & Verification',
      'Pre-approved Message Templates (Promotions, Order Updates, Inquiries)',
      'Interactive Catalog, Auto-Reply Workflow & Google SEO Setup',
      'Staff Training & Dashboard Access for Multiple Team Members'
    ],
    estimatedDays: '3–5 Working Days',
    requiredDocs: [
      'Official Business Mobile Number (not in use on personal WhatsApp)',
      'Facebook / Meta Business Manager Admin Access',
      'Business Registration Proof (GSTIN or Udyam Certificate)',
      'Business Email Address matching domain'
    ],
    image: heroBusinessGrowthImg
  }
];

export interface FaqItem {
  question: string;
  answer: string;
  category: 'schemes' | 'compliance' | 'web' | 'general';
}

export const FAQS: FaqItem[] = [
  {
    category: 'schemes',
    question: 'What is the difference between PMFME, PMEGP, NEEDS, and AABCS loan schemes?',
    answer: 'PMFME (Central) offers 35% subsidy up to ₹10L specifically for food processing units. PMEGP (Central) covers manufacturing (up to ₹50L) and services (up to ₹20L) with 15%–35% margin money subsidy. NEEDS (Tamil Nadu State) supports educated first-gen entrepreneurs for projects from ₹10L to ₹5 Cr with 25% subsidy (up to ₹75L) + 3% interest subvention. AABCS (Tamil Nadu State) empowers SC/ST entrepreneurs with 35% capital subsidy up to ₹1.50 Crore + 6% interest subvention.'
  },
  {
    category: 'schemes',
    question: 'Who is eligible for Tamil Nadu State Schemes like NEEDS, AABCS, UYEGP & Kalaignar Kaivinai?',
    answer: 'Residents of Tamil Nadu setting up new manufacturing or eligible service enterprises qualify based on scheme criteria: NEEDS requires degree/diploma/ITI and age 21–35 (45 for special categories); AABCS is dedicated to SC/ST entrepreneurs in TN; UYEGP supports unemployed youth (8th pass+) up to ₹15L project cost with 25% subsidy; Kalaignar Kaivinai Thittam supports artisans across 25+ trades up to ₹3L.'
  },
  {
    category: 'schemes',
    question: 'Can I get collateral-free loans under Mudra or CGTMSE alongside subsidies?',
    answer: 'Yes. Loans up to ₹10L–₹20L under PMMY (Mudra) and up to ₹5 Crores under CGTMSE do not require third-party collateral or property mortgage. Schemes like PMEGP, PMFME, NEEDS, and AABCS can be structured with CGTMSE guarantee cover so banks sanction term loans based on your DPR viability and CIBIL score.'
  },
  {
    category: 'schemes',
    question: 'Why is a bankable DPR mandatory for PMFME, PMEGP, NEEDS, and AABCS?',
    answer: 'A Detailed Project Report (DPR) is the core technical and financial blueprint scrutinized by DIC, KVIC, TIIC, and bank credit officers. It establishes machinery costs, raw material sourcing, 5-year P&L projections, Debt Service Coverage Ratio (DSCR), IRR, and break-even viability. Sensei Solutions drafts bank-ready DPRs tailored to each scheme portal.'
  },
  {
    category: 'compliance',
    question: 'How do I know whether I need a Basic, State, or Central FSSAI License?',
    answer: 'Turnover and production capacity dictate your FSSAI tier: Turnover up to ₹12 Lakhs/year requires a Basic Registration (Form A); Turnover between ₹12 Lakhs and ₹20 Crores/year (or 100 kg to 2 MT/day production) requires a State License (Form B); Turnover above ₹20 Crores/year, or units engaging in export/import, operating in multiple states, or manufacturing high-capacity dairy/meat requires a Central License.'
  },
  {
    category: 'compliance',
    question: 'Is GST and Udyam registration mandatory before applying for government loans?',
    answer: 'Udyam (MSME) Registration is essential for nearly all Central and Tamil Nadu subsidy schemes and priority sector lending. GST registration is mandatory if your turnover exceeds ₹40L (goods) / ₹20L (services), or if you sell interstate or via e-commerce, and is often required by machinery vendors and banks for larger term loans.'
  },
  {
    category: 'web',
    question: 'Can Sensei Solutions build our website and integrate online payments?',
    answer: 'Yes! We engineer modern, mobile-first websites and e-commerce stores with end-to-end integration of Indian payment gateways including Razorpay, Cashfree, and PhonePe supporting UPI (Google Pay, PhonePe, Paytm), NetBanking, and credit/debit cards with instant verification.'
  },
  {
    category: 'general',
    question: 'How do we get started and what is the typical onboarding process?',
    answer: 'You can submit an inquiry through our site or message us directly on WhatsApp at +91 82484 33141. We conduct an initial free 15-minute discovery consultation, evaluate which Central or Tamil Nadu scheme gives you the highest subsidy & lowest interest, provide a document checklist, and assign a dedicated advisor.'
  }
];
