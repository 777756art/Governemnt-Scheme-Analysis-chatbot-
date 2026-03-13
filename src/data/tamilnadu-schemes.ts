export const tamilNaduSchemesDatabase = [
  {
    id: 'tn-1',
    name: 'Pudhumai Penn Scheme',
    category: 'Women & Child Development',
    state: 'Tamil Nadu',
    description: 'Cash assistance scheme for girl child to support their education and welfare',
    keywords: ['pudhumai penn', 'girl child', 'education', 'support', 'cash', 'welfare'],
    eligibility: [
      'Girl child born on or after 01.01.2019',
      'Both parents are Tamil Nadu residents for at least 1 year',
      'Annual family income less than ₹72,000',
      'No age limit for girl child'
    ],
    benefits: [
      '₹1,000 at birth (within 30 days of registration)',
      '₹2,000 on first immunization completion',
      '₹5,000 on admission to Class 1',
      '₹3,000 on admission to Class 6',
      '₹10,000 on admission to Class 10',
      '₹5,000 on completion of Class 12'
    ],
    application_process: [
      'Register girl child at TNREG portal (tnreg.tn.gov.in)',
      'Submit birth certificate and proof',
      'Provide parent identity and address proof',
      'Submit annual income certificate from revenue office',
      'Link bank account details',
      'Money credited to registered account on milestones'
    ],
    application_deadline: 'Rolling basis - Apply anytime',
    official_link: 'https://tnreg.tn.gov.in',
    contact: 'Women & Child Development Department, Government of Tamil Nadu',
    total_amount: '₹26,000 per girl child',
    documents_required: [
      'Birth certificate',
      'Parent Aadhar/Voter ID',
      'Income certificate',
      'Bank account details',
      'Photo'
    ],
    notes: 'Scheme designed to prevent female infanticide and improve girl child welfare. Money credited at different life stages.',
  },
  {
    id: 'tn-2',
    name: 'Mahaiir Urmai Scheme (Mother\'s Honor)',
    category: 'Women Empowerment',
    state: 'Tamil Nadu',
    description: 'Empowerment scheme providing cash assistance to poor mothers and women heads of households',
    keywords: ['mahaiir urmai', 'mothers', 'women', 'empowerment', 'cash', 'support', 'widow'],
    eligibility: [
      'Mothers and women heads of households in Tamil Nadu',
      'Age 18-60 years (for applicants)',
      'Annual family income less than ₹72,000',
      'Widows, separated, divorced women',
      'Women from BPL families',
      'Resident of Tamil Nadu for minimum 1 year'
    ],
    benefits: [
      '₹1,000 monthly cash assistance to primary beneficiary',
      '₹500 monthly for up to 2 dependent children',
      'Additional ₹500 for senior citizen mother (above 60 years)',
      'Health insurance coverage (₹50,000 annually)',
      'Skill training support',
      'Microfinance access'
    ],
    application_process: [
      'Visit nearest Taluk or District office',
      'Apply with 10-A form (prescribed format)',
      'Submit income certificate from village officer',
      'Provide bank account details',
      'Attach identity proof and address proof',
      'Submit photographs of applicant',
      'Verification by village revenue officer',
      'Approval and account setup for monthly transfers'
    ],
    application_deadline: 'Rolling basis throughout the year',
    official_link: 'https://www.tn.gov.in/scheme/mahaiir-urmai',
    contact: 'Social Welfare Department, Government of Tamil Nadu',
    total_amount: '₹12,000 to ₹18,000 annually per beneficiary',
    documents_required: [
      'Income certificate',
      'Bank passbook copy',
      'Aadhar card',
      'Ration card',
      'Death certificate (if widow)',
      'Divorce decree (if divorced)',
      'Community certificate',
      'Address proof'
    ],
    special_benefits: [
      'Direct benefit transfer to bank account',
      'Quarterly disbursement',
      'No literacy requirement',
      'Automatic renewal after verification'
    ],
    notes: 'One of Tamil Nadu\'s flagship women empowerment schemes. Aims to reduce poverty and improve living standards of poor mothers.',
  },
  {
    id: 'tn-3',
    name: 'Thogai Scheme (Pension Scheme)',
    category: 'Social Security',
    state: 'Tamil Nadu',
    description: 'Old age, widow, disability pension scheme providing monthly assistance to vulnerable sections',
    keywords: ['thogai', 'pension', 'old age', 'widow', 'disability', 'social security'],
    eligibility: [
      'Age 60 years and above (for old age pension)',
      'Widows of all ages (widow pension)',
      'Persons with 40% or more disability (disability pension)',
      'Annual family income less than ₹72,000',
      'Resident of Tamil Nadu for minimum 3 years',
      'Should not be receiving any other government pension'
    ],
    benefits: [
      'Old Age Pension: ₹1,000 per month',
      'Widow Pension: ₹1,000 per month',
      'Disability Pension: ₹1,000 per month',
      'Additional ₹500 for widows with children under 10',
      'Medical assistance up to ₹25,000 annually',
      'Life insurance cover (₹50,000)',
      'Free healthcare at government hospitals'
    ],
    pension_details: {
      old_age: {
        amount: '₹1,000 per month',
        age: '60 years and above',
        criteria: 'Income less than ₹72,000 annually'
      },
      widow: {
        amount: '₹1,000 per month + ₹500 if children under 10',
        criteria: 'Husband\'s death certified',
        additional_benefit: 'Children education support up to ₹500 per month'
      },
      disability: {
        amount: '₹1,000 per month',
        disability_percent: '40% or more',
        additional: 'Mobility assistance and aids'
      }
    },
    application_process: [
      'Visit nearest Taluk revenue office',
      'Apply with prescribed form (available online)',
      'Submit birth certificate or age proof',
      'Provide income certificate from village officer',
      'Submit death certificate (for widow pension)',
      'Medical certificate (for disability pension)',
      'Bank account details and passbook copy',
      'Aadhar linked with bank account',
      'Verification by revenue officials',
      'Approval and monthly transfer setup'
    ],
    application_deadline: 'Rolling basis - Apply anytime',
    official_link: 'https://www.tn.gov.in/scheme/social-pension',
    contact: 'Social Welfare Department, Government of Tamil Nadu',
    total_annual_amount: '₹12,000 to ₹18,000 per beneficiary',
    documents_required: [
      'Birth certificate or age proof',
      'Income certificate',
      'Aadhar card or voter ID',
      'Ration card',
      'Bank passbook',
      'Death certificate (widow only)',
      'Medical certificate (disability only)',
      'Passport size photos',
      'Address proof'
    ],
    special_features: [
      'Quarterly disbursement of pension',
      'Direct transfer to bank account',
      'Automatic renewal on eligibility verification',
      'No service charge or deduction',
      'Integrated with health insurance scheme'
    ],
    additional_support: [
      'Medication assistance',
      'Hospitalization support',
      'Burial assistance',
      'Marriage assistance for widows',
      'Housing support schemes'
    ],
    notes: 'This is a comprehensive social security pension scheme covering three categories of vulnerable population in Tamil Nadu.',
  },
  {
    id: 'tn-4',
    name: 'Annal Padai Scheme',
    category: 'Education & Transport',
    state: 'Tamil Nadu',
    description: 'Free two-wheeler scheme for girls completing Class 12 education',
    keywords: ['annal padai', 'two wheeler', 'bike', 'girl', 'education', 'free'],
    eligibility: [
      'Girl students who completed Class 12 (12th standard)',
      'Scored minimum 50% marks in Class 12',
      'Tamil Nadu domicile',
      'Annual family income less than ₹2,50,000',
      'No two-wheeler provided previously under any government scheme',
      'From all communities and castes'
    ],
    benefits: [
      'Free two-wheeler (Hero or Honda model)',
      'New two-wheeler with registration',
      'One-year comprehensive insurance',
      'Helmet and safety accessories',
      'Registration and fitness certificate',
      'Free service for 1 year',
      'Fuel voucher for 1 month (₹500-1000)'
    ],
    application_process: [
      'Apply after Class 12 exam results',
      'Register on official portal (www.tnschoolsedu.gov.in)',
      'Submit Class 10 and 12 certificates',
      'Provide income certificate from village/taluk office',
      'Submit residential proof',
      'Community certificate',
      'Bank account details for voucher transfer',
      'Biometric verification at district level',
      'Beneficiary selection and two-wheeler allotment',
      'Pickup and registration process'
    ],
    application_deadline: 'After Class 12 result declaration - Usually June-August',
    official_link: 'https://www.tnschoolsedu.gov.in',
    contact: 'School Education Department, Government of Tamil Nadu',
    total_value: 'Approximately ₹70,000 - ₹90,000 per girl',
    documents_required: [
      'Class 10 certificate',
      'Class 12 certificate',
      'Income certificate (less than ₹2,50,000)',
      'Aadhar card',
      'Ration card',
      'Address proof',
      'Bank account details',
      'Passport size photos (4)',
      'Community certificate'
    ],
    two_wheeler_options: [
      'Hero Splendor (125cc)',
      'Honda CD 110 Dream',
      'Other models as per government selection'
    ],
    benefits_explained: [
      'Two-wheeler fully registered in beneficiary name',
      'Comprehensive insurance covers accidents and damage',
      'Helmet with protective visor included',
      'Lock and chain for security',
      'All registration documents provided',
      'First service free at authorized center'
    ],
    notes: 'Scheme aims to promote girls education and provide safe transportation. Highly popular among girl students in Tamil Nadu.',
  },
  {
    id: 'tn-5',
    name: 'Integrated Horticulture Development Mission',
    category: 'Agriculture & Farming',
    state: 'Tamil Nadu',
    description: 'Subsidy scheme promoting horticulture farming with technical and financial support',
    keywords: ['horticulture', 'farming', 'subsidy', 'agriculture', 'crops', 'development'],
    eligibility: [
      'Farmers in Tamil Nadu',
      'Land ownership proof required',
      'Minimum 0.5 acres for subsidy eligibility',
      'All categories of farmers eligible',
      'No age limit'
    ],
    benefits: [
      '50-60% subsidy on horticulture crop cultivation',
      '100% subsidy for drip/sprinkler irrigation system',
      'Free quality seedlings and saplings supply',
      'Technical training and extension support',
      'Soil health card preparation free',
      'Marketing linkage support',
      'Subsidy processing fee waived',
      'Easy loan terms for equipment'
    ],
    subsidy_details: {
      plants: {
        percentage: '50-60% of cost',
        crops: ['Mango', 'Coconut', 'Banana', 'Papaya', 'Guava', 'Flowers']
      },
      irrigation: {
        percentage: '100% subsidy',
        items: ['Drip system', 'Sprinkler system', 'Micro-irrigation']
      },
      input_subsidy: {
        percentage: '50%',
        items: ['Fertilizers', 'Plant protection chemicals', 'Seeds']
      }
    },
    application_process: [
      'Visit nearest Horticulture Department office',
      'Get application form (online/offline)',
      'Submit land records and ownership proof',
      'Submit agricultural ID/Aadhaar details',
      'Fill detailed farming proposal',
      'Field inspection by official',
      'Verification of land suitability',
      'Approval of subsidy application',
      'Disbursement in 2 tranches (40% + 60%)',
      'Technical monitoring throughout season'
    ],
    application_deadline: 'Rolling basis - January to June (Monsoon crops)',
    official_link: 'https://www.tnau.ac.in',
    contact: 'Horticulture Department & Tamil Nadu Agricultural University',
    total_subsidy_per_acre: '₹40,000 to ₹80,000',
    documents_required: [
      'Land ownership certificate/deed',
      'Aadhar card',
      'Bank account details',
      'Soil health card',
      'Agriculture ID',
      'Income certificate',
      'Photographs of land',
      'Proposal document'
    ],
    supported_crops: [
      'Mango (high subsidy)',
      'Coconut (high subsidy)',
      'Banana',
      'Papaya',
      'Guava',
      'Jackfruit',
      'Flowers (Jasmine, Marigold)',
      'Spices',
      'Vegetables (high value)'
    ],
    additional_support: [
      'Free training programs on horticulture',
      'Pest management guidance',
      'Harvesting and post-harvest technology',
      'Cold storage facility support',
      'Organic farming certification support',
      'Market linkage with buyers',
      'Export promotion assistance'
    ],
    notes: 'Major scheme to promote high-value horticulture crops in Tamil Nadu. Includes input subsidy and infrastructure development.',
  },
  {
    id: 'tn-6',
    name: 'Tamil Nadu Startup Scheme',
    category: 'Business & Entrepreneurship',
    state: 'Tamil Nadu',
    description: 'Incubation and startup support providing funding and mentorship to young entrepreneurs',
    keywords: ['startup', 'business', 'entrepreneur', 'funding', 'incubation', 'innovation'],
    eligibility: [
      'Registered startup under Startup India scheme',
      'Operating/incorporated from Tamil Nadu',
      'Less than 5 years from incorporation',
      'Manufacturing, services, or IT sector',
      'Founders aged 18-65 years',
      'Minimum 2 co-founders for certain categories'
    ],
    benefits: [
      'Seed funding: ₹10 lakh to ₹50 lakh',
      'Incubation support for 6-18 months',
      'Free office space (6-12 months)',
      'Mentorship from industry experts',
      'Network access to investors and VCs',
      'IPR filing assistance',
      'Tax exemptions and rebates',
      'No equity stake requirement',
      'Technical support and infrastructure access',
      'Market research assistance'
    ],
    funding_tiers: {
      seed: {
        amount: '₹10 lakh',
        stage: 'Idea stage to MVP'
      },
      growth: {
        amount: '₹25 lakh',
        stage: 'Initial revenue stage'
      },
      scale: {
        amount: '₹50 lakh',
        stage: 'Scaling and expansion'
      }
    },
    application_process: [
      'Register startup with Startup India (startupindia.gov.in)',
      'Get DPIIT recognition',
      'Apply through NASSCOM portal or TNSTARTUP portal',
      'Submit detailed business plan',
      'Include market analysis and financial projections',
      'Pitch presentation before selection committee',
      'Due diligence and background check',
      'Approval and fund disbursement',
      'Monthly mentoring and monitoring',
      'Milestone-based funding release'
    ],
    application_deadline: 'Rolling basis - Applications accepted throughout the year',
    official_link: 'https://www.tnstartup.in',
    contact: 'Department of Industry, Government of Tamil Nadu',
    total_support_value: '₹10 to ₹50 lakhs per startup',
    documents_required: [
      'Business registration certificate',
      'Founder Aadhar and PAN',
      'Business plan document',
      'Financial projections (3 years)',
      'Market analysis report',
      'IEC code (if manufacturing)',
      'Bank account details',
      'CIN number'
    ],
    sectors_supported: [
      'Software/IT services',
      'Agriculture technology',
      'Healthcare solutions',
      'Manufacturing',
      'E-commerce',
      'Green technology',
      'Biotech and pharma',
      'EdTech',
      'FinTech'
    ],
    support_provided: [
      'Dedicated incubation center access',
      'High-speed internet and utilities',
      'Meeting rooms and conference halls',
      'Laboratory facilities (if required)',
      'Accounting and legal support',
      'HR and recruitment assistance',
      'Demo and presentation space',
      'Business registration support'
    ],
    notes: 'Tamil Nadu aims to become a startup hub. Scheme provides comprehensive support for innovation-driven enterprises.',
  },
  {
    id: 'tn-7',
    name: 'Chief Minister Higher Education Scholarship',
    category: 'Education',
    state: 'Tamil Nadu',
    description: 'Merit-based scholarship for higher education students from economically weaker backgrounds',
    keywords: ['scholarship', 'education', 'merit', 'higher', 'study', 'college'],
    eligibility: [
      'Permanent residents of Tamil Nadu',
      'Studying in government or government-aided institutions',
      'Merit-based selection (marks-based)',
      'Annual family income less than ₹1,00,000',
      'Should not have availed similar scholarship',
      'All communities eligible'
    ],
    benefits: [
      '₹500 to ₹1,000 per month based on marks obtained',
      'Merit subsidy for B.A., B.Sc., B.Com, B.E. courses',
      'Awarded for full duration of degree (3-4 years)',
      'Direct transfer to beneficiary bank account',
      'No repayment required',
      'Additional examination fee reimbursement'
    ],
    scholarship_tiers: {
      tier1: {
        marks_range: 'Above 90%',
        amount: '₹1,000 per month',
        eligibility: 'Exceptional merit'
      },
      tier2: {
        marks_range: '80-90%',
        amount: '₹750 per month',
        eligibility: 'High merit'
      },
      tier3: {
        marks_range: '70-80%',
        amount: '₹500 per month',
        eligibility: 'Good merit'
      }
    },
    application_process: [
      'Available for college admission in government colleges',
      'Auto-enrolled on college admission',
      'Verification through college',
      'Mark sheets and income certificate submission',
      'Processing by Directorate of Collegiate Education',
      'Disbursement through bank transfer',
      'Monthly automatic crediting'
    ],
    application_deadline: 'Within 6 months of college admission',
    official_link: 'https://dce.tn.gov.in',
    contact: 'Directorate of Collegiate Education, Government of Tamil Nadu',
    total_annual_scholarship: '₹6,000 to ₹12,000 per student',
    documents_required: [
      'Mark sheet of last examination',
      'Income certificate',
      'Aadhar card',
      'College admission letter',
      'Bank account details',
      'Address proof'
    ],
    supported_courses: [
      'B.A. (all streams)',
      'B.Sc. (all streams)',
      'B.Com',
      'B.E./B.Tech (all specializations)',
      'B.B.A',
      'Other undergraduate programs'
    ],
    additional_benefits: [
      'Examination fee exemption',
      'Library card free access',
      'Hostel fee concession in some colleges',
      'Priority in hostel allotment',
      'Placement assistance'
    ],
    notes: 'Scholarships are awarded based on academic performance. Monthly disbursement ensures financial support throughout study period.',
  },
  {
    id: 'tn-8',
    name: 'Chief Minister Integrated Crop Insurance Scheme',
    category: 'Agriculture',
    state: 'Tamil Nadu',
    description: 'Comprehensive crop insurance protecting farmers against crop failures and natural calamities',
    keywords: ['insurance', 'crop', 'farming', 'protection', 'loss', 'harvest'],
    eligibility: [
      'All farmers in Tamil Nadu (cultivators of land)',
      'Landowners and tenant farmers',
      'Share croppers',
      'Cultivators of notified crops'
    ],
    benefits: [
      'Coverage against crop failures due to natural calamities',
      'Premium subsidy: 50% from state and 25% from center',
      'Farmers pay only 25% of premium',
      'Coverage up to 100% of crop loss',
      'Quick settlement within 90 days',
      'No upper limit on sum insured'
    ],
    coverage_details: {
      seasonal_rainfall: 'Coverage for deficient rainfall',
      pest_disease: 'Coverage for major pest/disease outbreak',
      natural_calamities: 'Coverage for floods, cyclone, drought',
      post_harvest: '14 days post-harvest drying coverage'
    },
    application_process: [
      'Register through Common Service Center or online',
      'Provide land details and crop information',
      'Submit farmer ID and payment document',
      'Premium payment (25% farmer share)',
      'Receive insurance certificate',
      'Report crop loss within 72 hours of occurrence',
      'Field verification and claim assessment',
      'Compensation disbursement'
    ],
    application_deadline: 'Before sowing season (30 days prior to crop sowing)',
    official_link: 'https://www.tnau.ac.in',
    contact: 'Agricultural Department, Government of Tamil Nadu',
    documents_required: [
      'Aadhar card',
      'Land ownership/lease certificate',
      'Patta/chitta',
      'Bank account details',
      'Crop details and sowing date'
    ],
    insured_crops: [
      'Paddy',
      'Cotton',
      'Sugarcane',
      'Groundnut',
      'Coconut',
      'Banana',
      'Turmeric',
      'Spices'
    ],
    notes: 'State-specific modification of PMFBY providing higher subsidy benefit to Tamil Nadu farmers.',
  },
];
