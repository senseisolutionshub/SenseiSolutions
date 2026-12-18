import complianceAdvisoryImg from '../assets/images/compliance_advisory_1794337888343.jpg';
import dscUsbTokenImg from '../assets/images/dsc_usb_token_1797308694782.jpg';
import tnTendersDeskImg from '../assets/images/tn_tenders_desk_1797352177181.jpg';
import ecommerceWebDevImg from '../assets/images/ecommerce_web_dev_1794337888847.jpg';
import foodProcessingImg from '../assets/images/food_processing_pmfme_1794337887254.jpg';
import heroBusinessGrowthImg from '../assets/images/hero_business_growth_1794337886858.jpg';

export interface ServiceItem {
  id: string;
  catalogIds?: string[];
  category: 'schemes' | 'compliance' | 'web' | 'automation';
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  shortDesc: string;
  shortDescPoints: string[];
  fullDesc: string;
  fullDescPoints: string[];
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
  metaDescription: string;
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
    metaDescription:
      'Apply for PMFME 35% food processing capital subsidy up to ₹10 Lakhs with bankable 5-year DPR, MoFPI portal filing, and PSU bank coordination.',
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
    metaDescription:
      'Get 15%–35% PMEGP margin money subsidy up to ₹50L manufacturing & ₹20L service projects with KVIC/DIC DPR preparation and bank loan assistance.',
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
    metaDescription:
      'Apply for Tamil Nadu NEEDS scheme: 25% capital subsidy up to ₹75 Lakhs plus 3% interest subvention for first-generation graduates via DIC & TIIC.',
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
    metaDescription:
      'Unlock Tamil Nadu AABCS scheme benefits: 35% capital subsidy up to ₹1.50 Crore plus 6% interest subvention for SC/ST entrepreneurs with DPR support.',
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
    metaDescription:
      'Launch micro manufacturing or service units in Tamil Nadu under UYEGP with 25% state subsidy up to ₹3.75 Lakhs via DIC DPR & application filing.',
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
    metaDescription:
      'Claim Tamil Nadu MSME 25% Plant & Machinery capital subsidy up to ₹1.50 Crore plus 20% LTPT power tariff rebate for 36 months with TANSIDCO/TIIC filing.',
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
    metaDescription:
      'Apply for Tamil Nadu Kalaignar Kaivinai Thittam artisan loans up to ₹3 Lakhs with 25% capital subsidy up to ₹50,000 and 5% interest subvention.',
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
    metaDescription:
      'Get collateral-free PMMY MUDRA business loans up to ₹20 Lakhs (Shishu, Kishore, Tarun & Tarun Plus) with bankable CMA data and project reports.',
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
    metaDescription:
      'Secure zero-collateral MSME term loans and CC/OD limits up to ₹5 Crore under CGTMSE guarantee cover with bankable DPR and CMA financial appraisal.',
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
    metaDescription:
      'Apply for Stand-Up India greenfield business loans from ₹10 Lakhs to ₹1 Crore for women and SC/ST entrepreneurs with bank-ready DPR structuring.',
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
    metaDescription:
      'Access PM Vishwakarma collateral-free loans up to ₹3 Lakhs at 5% fixed interest, ₹15,000 toolkit grant, and artisan certification across 18 trades.',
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
    metaDescription:
      'Finance cold storage, warehousing, grading & agri-processing projects via AIF & NABARD with 3% interest subvention up to ₹2 Crore and CGTMSE cover.',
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
    metaDescription:
      'Apply for Tamil Nadu TAHDCO SC/ST entrepreneur schemes with 30% capital subsidy up to ₹3+ Lakhs for retail, vehicles, dairy, and service ventures.',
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
    metaTitle: 'FSSAI Food License & FoSCoS Filing | Sensei Solutions',
    metaDescription:
      'Apply for FSSAI Basic, State, or Central food licenses via FoSCoS with FSMS plans, lab testing guidance, and inspection compliance for manufacturers & kitchens.',
    keywords: ['FSSAI registration', 'FSSAI state license', 'FoSCoS filing', 'FSMS plan', 'Swiggy Zomato FSSAI'],
    shortDesc: 'Basic Registration, State License, and Central FSSAI License for food manufacturers, cloud kitchens, and traders.',
    shortDescPoints: [
      'Basic Registration, State License & Central FSSAI licensing via FoSCoS',
      'Mandatory legal compliance preventing penalties up to ₹5 Lakhs',
      'Essential for selling on Swiggy, Zomato, Amazon, Blinkit & retail stores',
      'Includes FSMS plan, food/water lab testing & annual return advisory'
    ],
    fullDesc: 'Complete food regulatory certification under the Food Safety and Standards Authority of India (FSSAI).',
    fullDescPoints: [
      'Complete food regulatory certification under the Food Safety and Standards Authority of India (FSSAI)',
      'Covers Basic Registration (Form A), State License (Form B), and Central FSSAI License tiers',
      'Thorough capacity, premises, and distribution analysis to prevent portal rejections or delays',
      'Mandatory for food manufacturers, cloud kitchens, bakeries, traders, and Swiggy/Zomato/Amazon sellers',
      'Includes guidance on food & water lab testing, FSMS recall plans, and annual inspection readiness'
    ],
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
    metaTitle: 'GSTIN Registration & Return Filing | Sensei Solutions',
    metaDescription:
      'Get your GSTIN in 3–5 days with HSN/SAC setup, export LUT, GSTR-1 & GSTR-3B return filing, and ITC reconciliation for proprietorships, LLPs, and companies.',
    keywords: ['GST registration', 'GSTIN filing', 'GSTR-1 GSTR-3B', 'export LUT', 'GST consultant Tamil Nadu'],
    shortDesc: 'New GSTIN registration, LUT for exporters, monthly GSTR-1 / 3B filing, and input tax credit (ITC) reconciliation.',
    shortDescPoints: [
      'New GSTIN registration for Proprietorship, Partnership, LLP & Pvt Ltd',
      'Legal authorization for interstate sales, current accounts & payment gateways',
      'Zero-rated export LUT setup, GSTR-1 / 3B filing & ITC reconciliation',
      'Includes free 1-month initial GST return filing support'
    ],
    fullDesc: 'Seamless Goods and Services Tax (GST) registration and ongoing advisory for businesses across India.',
    fullDescPoints: [
      'Seamless Goods & Services Tax (GST) registration for proprietorships, partnerships, LLPs, and Pvt Ltd companies',
      'Legally enables interstate sales, B2B tax invoicing, current bank accounts, and payment gateways',
      'Includes HSN/SAC classification, invoice formatting, and Letter of Undertaking (LUT) for exporters',
      'Accurate GSTR-1 / GSTR-3B return filing and ITC reconciliation to prevent penalties and supplier mismatches',
      'Comes with complimentary 1-month initial GST return filing assistance'
    ],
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
    metaTitle: 'Udyam MSME, DGFT IEC & Trade License | Sensei Solutions',
    metaDescription:
      'Obtain official QR-verified Udyam MSME registration, DGFT Import Export Code (IEC), and trade licenses in 1–3 days to unlock subsidies and 50% TM fee rebates.',
    keywords: ['Udyam MSME registration', 'DGFT IEC code', 'trade license Tamil Nadu', 'MSME certificate'],
    shortDesc: 'Instant Udyam MSME certification, DGFT Import Export Code (IEC), Shop & Establishment, and priority sector eligibility.',
    shortDescPoints: [
      'Official Ministry of MSME Udyam Certificate with QR verification in 1–2 days',
      'DGFT Import Export Code (IEC) & AD Code guidance for global trade',
      'Unlocks 50% Trademark fee subsidy & Central/TN Govt loan eligibility',
      'Delayed payment protection under MSME Samadhaan & Shop/Trade licensing'
    ],
    fullDesc: 'Establish your legal MSME status and international trade credentials within days.',
    fullDescPoints: [
      'Official Ministry of MSME Udyam Registration Certificate with QR verification & accurate NIC codes',
      'Unlocks eligibility for Central & Tamil Nadu Government loan subsidies, priority credit, and power concessions',
      'Provides 50% government rebate on Trademark/Patent filing fees and MSME Samadhaan payment protection',
      'DGFT Import Export Code (IEC) registration with AD Code and export LUT guidance for international trade',
      'Includes Shop & Establishment and local Trade License filing support'
    ],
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
    metaTitle: 'Trademark, ISO & Company Incorporation | Sensei Solutions',
    metaDescription:
      'Protect your brand with Trademark TM-A filing (50% MSME fee rebate), ISO 9001/22000 & HACCP certification, and Pvt Ltd, LLP, or Partnership registration.',
    keywords: ['Trademark registration', 'ISO 9001 22000', 'HACCP certification', 'Pvt Ltd LLP incorporation'],
    shortDesc: 'Brand name & logo Trademark (TM) filing, ISO 9001/22000/HACCP certification, and Proprietorship / Partnership / Pvt Ltd setup.',
    shortDescPoints: [
      'Brand name & logo Trademark (TM) filing across all 45 Nice classes',
      '50% statutory Govt fee rebate on Trademark filing via Udyam MSME',
      'Accredited ISO 9001, ISO 22000 & HACCP certification for B2B tenders',
      'Complete MCA registration for Pvt Ltd, LLP & Partnership firms'
    ],
    fullDesc: 'Protect your brand identity and build enterprise credibility with Trademark, ISO, and company setup.',
    fullDescPoints: [
      'End-to-end brand name and logo Trademark (TM-A) filing across all 45 Nice classes with conflict search',
      'Instant ™ symbol usage authorization plus 50% statutory fee reduction for Udyam MSME holders',
      'Accredited ISO 9001 (Quality), ISO 22000 (Food Safety), HACCP & GMP certifications for tenders and retail chains',
      'Complete entity incorporation including Proprietorship, Partnership Deed drafting, LLP, and Private Limited MCA setup',
      'Covers PAN, TAN, MOA/AOA preparation, and statutory registration documentation'
    ],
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
    metaTitle: 'Class 3 DSC USB Token (Sign & Encrypt) | Sensei Solutions',
    metaDescription:
      'Buy CCA-licensed Class 3 Combo DSC USB tokens (₹5,000) for MCA, GST, Income Tax, DGFT, GeM, TN e-Tenders & corporate PDF signing with fast video eKYC.',
    keywords: ['Class 3 DSC USB token', 'signing encryption DSC', 'e-Tender DSC', 'GST MCA digital signature'],
    shortDesc: 'FIPS-compliant Class 3 Combo Digital Signature Certificate USB token supporting both Signing and Encryption across all government and private online portals.',
    shortDescPoints: [
      'CCA-licensed Class 3 Combo DSC supporting both Digital Signing & Encryption',
      'Accepted on all Govt portals: MCA, GST, Income Tax, EPFO, DGFT, GeM & e-Tenders',
      'Valid for private & corporate online signing: PDF contracts, invoices & legal deeds',
      'Issued on a FIPS-compliant USB hardware token via fast paperless video eKYC'
    ],
    fullDesc: 'Acquire a CCA-licensed Class 3 Combo Digital Signature Certificate (Signing + Encryption) on a FIPS-compliant USB hardware token.',
    fullDescPoints: [
      'CCA-licensed Class 3 Combo Digital Signature Certificate combining both Digital Signing and End-to-End Encryption',
      'Provisioned on a tamper-resistant, FIPS-compliant cryptographic USB hardware token (Plug & Play)',
      'Legally valid under the Information Technology Act, 2000 across all Central & State Government portals',
      'Seamless compatibility with MCA, GST, Income Tax, EPFO, DGFT/IEC, GeM, e-Procurement & e-Tendering portals',
      'Ideal for private & corporate online signing including PDF contracts, tax invoices, banking mandates & board filings',
      'Fast 1–2 day issuance via paperless Aadhaar/PAN OTP and 20-second video eKYC verification'
    ],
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
    id: 'tn-govt-tenders',
    catalogIds: ['tn_govt_tenders'],
    category: 'compliance',
    title: 'Tamil Nadu Govt e-Tenders & Bid Filing',
    metaTitle: 'TN Govt e-Tenders & Bid Filing Desk | Sensei Solutions',
    metaDescription:
      'Complete Tamil Nadu e-Tender registration and bid filing (₹10,000) for Highways, DRDA, Fisheries, TASMAC, PWD & Municipalities. Class 3 DSC priced separately.',
    keywords: ['Tamil Nadu Govt tenders', 'tntenders.gov.in', 'Highways DRDA Fisheries TASMAC tender', 'e-procurement bid filing'],
    shortDesc: 'End-to-end e-Tender registration, technical & financial BoQ preparation, and online bid submission for TN Highways, DRDA, Fisheries, TASMAC, PWD & Municipal departments.',
    shortDescPoints: [
      'End-to-end filing across TN Highways, DRDA, Fisheries, TASMAC, PWD & Municipalities',
      'Bidder enrollment on tntenders.gov.in, tender search & eligibility verification',
      'Technical Cover compilation, Financial BoQ (.xls) prep, EMD & encrypted bid upload',
      'Includes DSC portal mapping (Class 3 DSC USB Token priced separately at ₹5,000)'
    ],
    fullDesc: 'Complete Tamil Nadu Government e-Tender participation and bid submission support via tntenders.gov.in.',
    fullDescPoints: [
      'Covers major Tamil Nadu Government departments: Highways, DRDA, Fisheries, TASMAC, PWD, TWAD Board, Municipalities & State PSUs',
      'Complete bidder enrollment and vendor profile setup on the official TN e-Procurement portal (tntenders.gov.in)',
      'Tender discovery, eligibility scrutiny, pre-bid query drafting, and corrigendum monitoring',
      'Accurate Technical Cover compilation, Financial BoQ (.xls) formatting, and checklist verification',
      'EMD / tender fee challan payment guidance, digital bid encryption, and timely online submission receipt',
      'Includes Class 3 DSC driver setup & portal mapping (Mandatory Class 3 Combo DSC USB Token is priced separately at ₹5,000)'
    ],
    highlight: 'Highways · DRDA · Fisheries · TASMAC',
    benefits: [
      'Complete e-Tender filing across TN Highways, DRDA, Fisheries, TASMAC, PWD, TWAD & Municipalities',
      'Bidder enrollment on tntenders.gov.in, tender discovery, eligibility audit & pre-bid query drafting',
      'Accurate Technical Cover & Financial BoQ (.xls) preparation, EMD / tender fee guidance & encrypted bid upload',
      'Class 3 Combo DSC (Signing + Encryption) driver setup & portal mapping included (DSC USB Token priced separately at ₹5,000)'
    ],
    deliverables: [
      'TN e-Procurement Portal (tntenders.gov.in) Bidder Registration & Vendor Profile Setup',
      'Tender Eligibility Assessment, Technical Cover Document Compilation & Checklist Audit',
      'Financial Bid / BoQ Sheet Validation & Digital Signing / Encryption Support',
      'EMD & Tender Fee Online Payment Guidance, Bid Freeze Receipt & Corrigendum Alerts',
      'Class 3 DSC USB Token Portal Mapping & Browser Configuration (DSC Token billed separately — ₹5,000)'
    ],
    estimatedDays: '2–5 Working Days',
    requiredDocs: [
      'Class 3 Combo DSC USB Token — Signing + Encryption (Mandatory; available separately at ₹5,000)',
      'PAN Card, GSTIN Registration & Udyam (MSME) Certificate (for eligible EMD exemptions)',
      'Department Contractor Registration / Solvency Certificate / Prior Work Experience & Completion Proofs',
      'Audited Turnover / Balance Sheet (Last 3 Years), Cancelled Bank Cheque & Authorized Signatory Letter'
    ],
    image: tnTendersDeskImg
  },
  {
    id: 'ecommerce-web',
    catalogIds: ['ecommerce'],
    category: 'web',
    title: 'Custom E-Commerce & Business Websites',
    metaTitle: 'Custom E-Commerce & UPI Websites | Sensei Solutions',
    metaDescription:
      'Build fast mobile e-commerce stores integrated with Razorpay, PhonePe, Cashfree, and UPI—complete with inventory admin, SSL hosting, and WhatsApp order alerts.',
    keywords: ['custom ecommerce website', 'Razorpay UPI integration', 'D2C online store India', 'business website development'],
    shortDesc: 'Ultra-fast, mobile-responsive custom websites and e-commerce stores integrated with Razorpay, Cashfree & UPI.',
    shortDescPoints: [
      'Mobile-first custom e-commerce storefront with sub-1.2s load performance',
      'Integrated Indian payment gateways: Razorpay, PhonePe, Cashfree & instant UPI',
      'Zero monthly platform commissions with full inventory & order admin panel',
      'Automated WhatsApp order alerts & shipping sync (Shiprocket / Delhivery)'
    ],
    fullDesc: 'High-converting custom websites and digital storefronts engineered for Indian consumers.',
    fullDescPoints: [
      'Custom mobile-responsive e-commerce and business web applications engineered for Indian shoppers',
      'Lightning-fast load times under 1.2 seconds with zero recurring marketplace commissions',
      'End-to-end payment gateway integration supporting UPI, Cards, NetBanking & COD (Razorpay, Cashfree, PhonePe)',
      'Complete product catalog management, inventory admin dashboard, and SSL-secured cloud hosting',
      'Automated WhatsApp order confirmation and shipping integration with Shiprocket, Delhivery & India Post'
    ],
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
    metaTitle: 'WhatsApp Cloud API & Local SEO Setup | Sensei Solutions',
    metaDescription:
      'Automate customer inquiries with official Meta WhatsApp Cloud API, interactive catalogs, verified broadcasts, Google Business SEO, and CRM lead synchronization.',
    keywords: ['WhatsApp Cloud API', 'WhatsApp catalog marketing', 'Google Business Profile SEO', 'CRM WhatsApp automation'],
    shortDesc: 'Automated WhatsApp product catalogs, verified broadcast campaigns, SEO & Google Business Profile growth.',
    shortDescPoints: [
      'Meta-approved WhatsApp Cloud API setup & verified Business Manager account',
      'Interactive product catalog, automated inquiry replies & approved templates',
      'Local SEO & Google Business Profile optimization for high-intent inbound leads',
      'Direct lead sync to Google Sheets or CRM with multi-agent team dashboard'
    ],
    fullDesc: 'Meta-approved WhatsApp Cloud API automation, catalog commerce, and local SEO growth engine.',
    fullDescPoints: [
      'Official Meta-approved WhatsApp Cloud API configuration with high-throughput verified broadcast limits',
      'Interactive WhatsApp product catalog setup synchronized with your services and pricing',
      'Conversational auto-responders that automate up to 80% of routine customer pricing and inquiry messages',
      'Google Business Profile optimization and local SEO setup for consistent organic discovery',
      'Direct lead capture synced to Google Sheets or CRM plus staff onboarding for multi-agent access'
    ],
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
