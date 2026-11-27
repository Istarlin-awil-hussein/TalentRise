import {
  JobCategory,
  JobOpportunity,
  MentorProfile,
  NetworkingPost,
  PlatformActivityItem,
  ResourceArticle,
  ResourceCategory,
  UserProfile,
} from '../types';

export const JOB_CATEGORIES: JobCategory[] = [
  'Software Development',
  'Information Technology',
  'Data Analysis',
  'Digital Marketing',
  'Finance',
  'Project Management',
  'Healthcare Administration',
  'Community Development',
  'Humanitarian Work',
  'Education',
  'Business Administration',
];

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'CV Writing',
  'Interview Preparation',
  'Digital Skills',
  'Communication',
  'Remote Work',
  'Financial Literacy',
  'Entrepreneurship',
  'Career Development',
  'Credential Recognition',
  'Professional Networking',
];

export const EDUCATION_LEVELS = [
  'Secondary / High School Diploma',
  'Vocational / Technical Certificate',
  'Associate Degree',
  "Bachelor's Degree",
  "Master's Degree",
  'Doctorate (PhD / MD)',
  'Professional Licensure / Equivalent',
];

export const COUNTRIES_LIST = [
  'Germany',
  'United Kingdom',
  'Canada',
  'Netherlands',
  'Sweden',
  'France',
  'Ireland',
  'Jordan',
  'Kenya',
  'Remote / International',
];

export const CREDENTIAL_CHECKLIST_STEPS = [
  {
    id: 'cred-1',
    title: 'Inventory Academic Degrees & Transcripts',
    category: 'Qualification recognition',
    description:
      'Catalog degree titles, issuing institutions, study durations, and credit hours—even if physical originals are currently unavailable.',
  },
  {
    id: 'cred-2',
    title: 'Identify Regulated vs. Non-Regulated Professions',
    category: 'Qualification recognition',
    description:
      'Check whether your target role (e.g., clinical healthcare, civil engineering, accounting) requires statutory licensing in your host country.',
  },
  {
    id: 'cred-3',
    title: 'Prepare Translated Summaries & Course Syllabi',
    category: 'Qualification recognition',
    description:
      'Draft concise English or host-language descriptions of core coursework and thesis focus to support recognition assessors.',
  },
  {
    id: 'cred-4',
    title: 'Complete Independent Skills Benchmarking',
    category: 'Skills assessment',
    description:
      'Use recognized open technical assessments, portfolio repositories, or employer work samples to demonstrate current applied competence.',
  },
  {
    id: 'cred-5',
    title: 'Evaluate Bridging Courses or Micro-Credentials',
    category: 'Bridging courses',
    description:
      'Target short regulatory or terminology bridging modules rather than repeating an entire degree.',
  },
  {
    id: 'cred-6',
    title: 'Compile Alternative Evidence of Prior Experience',
    category: 'Alternative evidence of experience',
    description:
      'Gather project artifacts, GitHub repositories, published reports, former supervisor letters, or client case summaries.',
  },
];

export const CREDENTIAL_GUIDANCE_MODULES = [
  {
    id: 'guidance-recognition',
    title: 'Qualification Recognition Pathways',
    summary:
      'How national recognition bodies evaluate foreign university degrees and vocational diplomas.',
    points: [
      'Consult recognized national frameworks (such as ENIC-NARIC centers in Europe, WES/ICAS in Canada, or Anabin in Germany).',
      'Explore UNESCO Qualifications Passport or Council of Europe EQPR pathways when formal transcripts cannot be retrieved.',
      'Separate academic degree equivalency (general recognition) from professional Chamber or Board licensing.',
    ],
  },
  {
    id: 'guidance-assessment',
    title: 'Skills Assessment & Practical Validation',
    summary:
      'Demonstrating competence directly to hiring managers alongside formal paperwork.',
    points: [
      'Map legacy job titles and industry tools to host-country competency standards (e.g., ESCO or O*NET terminology).',
      'Create 2–3 concise case studies explaining problems solved, tools used, and measurable outcomes delivered.',
      'Use standardized technical assessments or verified employer work trials where applicable.',
    ],
  },
  {
    id: 'guidance-bridging',
    title: 'Bridging Courses & Targeted Upskilling',
    summary:
      'Short, focused training programs that close host-country regulatory or software gaps.',
    points: [
      'Prioritize domain-specific terminology, local accounting/tax standards, or regional healthcare administration workflows.',
      'Look for tuition-waived university bridging cohorts and NGO-sponsored vocational fellowships.',
    ],
  },
  {
    id: 'guidance-certifications',
    title: 'Industry Professional Certifications',
    summary:
      'Portable global credentials recognized immediately across borders.',
    points: [
      'Globally portable credentials (AWS, Google Cloud, CompTIA, PMP, CFA, Scrum.org, ACCA) reduce local recognition friction.',
      'Highlight active certification numbers and renewal dates clearly on your TalentBridge profile.',
    ],
  },
  {
    id: 'guidance-alternative',
    title: 'Alternative Evidence of Experience',
    summary:
      'Documenting career achievements when formal employer HR records are unreachable.',
    points: [
      'Use archived work products (sanitized for confidentiality), open-source code, design decks, or published articles.',
      'Include peer or former colleague recommendations on LinkedIn or structured reference statements.',
    ],
  },
];

export interface ReadinessCountryGuide {
  country: string;
  overview: string;
  workAuthorizationNote: string;
  contractEssentials: string[];
  bankingAndInvoicing: string[];
  checklist: { id: string; title: string; topic: string; description: string }[];
}

export const READINESS_COUNTRY_GUIDES: Record<string, ReadinessCountryGuide> = {
  Germany: {
    country: 'Germany',
    overview:
      'Educational overview of employment onboarding, standard German employment contracts (Arbeitsvertrag), tax IDs, and banking access.',
    workAuthorizationNote:
      'Always verify your current residence permit work-access conditions directly with your local Ausländerbehörde or legal aid clinic before signing.',
    contractEssentials: [
      'Written Arbeitsvertrag specifying gross monthly salary (Bruttogehalt), weekly hours, probation period (Probezeit, max 6 months), and statutory notice periods.',
      'Statutory social security contributions (health, pension, unemployment, care insurance) are shared with your employer.',
      'Minimum 20–24 paid vacation days depending on a 5- or 6-day workweek (many tech firms offer 28–30 days).',
    ],
    bankingAndInvoicing: [
      'Every resident has a legal right to a basic payment account (Basiskonto) with IBAN for receiving salary.',
      'Employers require your 11-digit Steuer-ID (Tax ID) and social security number (Sozialversicherungsnummer).',
      'Freelance invoicing requires registration with the Finanzamt (Steuernummer) and clear invoice numbering, VAT status, and service dates.',
    ],
    checklist: [
      {
        id: 'de-1',
        title: 'Confirm work permission status with local integration/legal advisor',
        topic: 'Work authorization',
        description: 'Understand whether your status permits dependent employment, self-employment, or requires Federal Employment Agency approval.',
      },
      {
        id: 'de-2',
        title: 'Open an IBAN bank account (Basiskonto or standard checking)',
        topic: 'Banking access',
        description: 'Needed for receiving salary payments, rent transfers, and statutory health insurance setup.',
      },
      {
        id: 'de-3',
        title: 'Locate Tax ID (Steuer-ID) and Health Insurance membership',
        topic: 'Employment documentation',
        description: 'Required by HR payroll departments prior to your first monthly salary run.',
      },
      {
        id: 'de-4',
        title: 'Review contract probation, notice period, and IP clauses',
        topic: 'Understanding employment contracts',
        description: 'Check Probezeit duration, vacation entitlement, and remote work location clauses.',
      },
      {
        id: 'de-5',
        title: 'Set up compliant invoice template (if contracting)',
        topic: 'Invoicing & compliance',
        description: 'Include full legal name, address, tax number, sequential invoice number, and payment terms.',
      },
    ],
  },
  'United Kingdom': {
    country: 'United Kingdom',
    overview:
      'Educational guidance on UK Right to Work checks, PAYE payroll, National Insurance numbers, and UK banking.',
    workAuthorizationNote:
      'Employers conduct statutory Right to Work checks; consult official gov.uk guidance or accredited immigration advisers for individual eligibility.',
    contractEssentials: [
      'Written Statement of Employment Particulars provided on or before day one, covering pay, hours, holiday entitlement (28 days statutory incl. bank holidays), and notice.',
      'Auto-enrolment workplace pension rules apply once earnings exceed statutory thresholds.',
    ],
    bankingAndInvoicing: [
      'Apply for a National Insurance (NI) number if not already issued; you can usually begin working while awaiting your NI number.',
      'Digital and high-street banks offer basic accounts with alternative proof-of-address letters from local authorities or support agencies.',
      'Sole traders must register for Self Assessment with HMRC if annual trading income exceeds £1,000.',
    ],
    checklist: [
      {
        id: 'uk-1',
        title: 'Review Right to Work share code process on official portals',
        topic: 'Work authorization',
        description: 'Know how digital status verification works for UK employers without sharing unnecessary documents.',
      },
      {
        id: 'uk-2',
        title: 'Obtain or verify National Insurance (NI) number',
        topic: 'Employment documentation',
        description: 'Ensures accurate PAYE income tax and pension deductions.',
      },
      {
        id: 'uk-3',
        title: 'Open a UK GBP sort-code and account-number bank account',
        topic: 'Banking access',
        description: 'Required for UK BACS/Faster Payments salary deposits.',
      },
      {
        id: 'uk-4',
        title: 'Check PAYE payslip breakdown and pension opt-in terms',
        topic: 'Financial literacy',
        description: 'Understand gross pay, Income Tax, National Insurance, and employer pension matching.',
      },
      {
        id: 'uk-5',
        title: 'Understand IR35 / Self Assessment basics for remote contracts',
        topic: 'Remote employment',
        description: 'Distinguish employed PAYE contracts from independent contractor agreements.',
      },
    ],
  },
  Canada: {
    country: 'Canada',
    overview:
      'Educational overview of Canadian SIN onboarding, provincial employment standards, banking, and remote contracting.',
    workAuthorizationNote:
      'Work eligibility depends on your specific permit or status; consult IRCC resources or licensed community settlement agencies.',
    contractEssentials: [
      'Employment standards vary by province (e.g., Ontario ESA, BC Employment Standards) covering overtime, statutory holidays, and vacation pay.',
      'Offer letters should clearly list base salary, benefits waiting period, and termination notice.',
    ],
    bankingAndInvoicing: [
      'A 9-digit Social Insurance Number (SIN) is required within 3 days of starting employment.',
      'Most major Canadian banks offer newcomer banking packages with zero monthly fees for the first 12 months.',
      'Independent contractors track HST/GST registration thresholds (typically CAD $30,000 over four consecutive quarters).',
    ],
    checklist: [
      {
        id: 'ca-1',
        title: 'Verify Social Insurance Number (SIN) readiness',
        topic: 'Employment documentation',
        description: 'Keep your SIN confidential and provide it only after accepting a confirmed job offer.',
      },
      {
        id: 'ca-2',
        title: 'Explore newcomer chequing account options',
        topic: 'Banking access',
        description: 'Enable Interac e-Transfer and direct payroll deposit.',
      },
      {
        id: 'ca-3',
        title: 'Review provincial employment standards for your province',
        topic: 'Understanding employment contracts',
        description: 'Know statutory holiday pay, overtime thresholds, and severance rights.',
      },
      {
        id: 'ca-4',
        title: 'Learn T4 vs. T4A tax slip differences',
        topic: 'Financial literacy',
        description: 'Understand payroll withholding versus setting aside reserves as a contractor.',
      },
    ],
  },
  Netherlands: {
    country: 'Netherlands',
    overview:
      'Educational guidance on Dutch BSN registration, employment contracts (arbeidsovereenkomst), and ZZP invoicing.',
    workAuthorizationNote:
      'Check UWV and IND guidelines or local municipal work-support desks for status-specific employment rules.',
    contractEssentials: [
      'Contracts specify fixed-term (tijdelijk) or permanent (vast) status, 8% statutory holiday allowance (vakantiegeld), and collective labor agreements (CAO) if applicable.',
    ],
    bankingAndInvoicing: [
      'A Burgerservicenummer (BSN) and Dutch/SEPA IBAN are essential for payroll and mandatory Dutch health insurance.',
      'Self-employed professionals register at the Kamer van Koophandel (KvK) and receive a VAT ID (btw-id).',
    ],
    checklist: [
      {
        id: 'nl-1',
        title: 'Verify BSN registration and DigiD access',
        topic: 'Employment documentation',
        description: 'Essential for municipal, tax, and healthcare onboarding.',
      },
      {
        id: 'nl-2',
        title: 'Confirm SEPA IBAN bank account setup',
        topic: 'Banking access',
        description: 'Required for monthly salary and holiday allowance deposits.',
      },
      {
        id: 'nl-3',
        title: 'Understand gross-to-net salary and 8% holiday allowance',
        topic: 'Financial literacy',
        description: 'Review how vakantiegeld is accrued and paid (monthly or annually in May).',
      },
      {
        id: 'nl-4',
        title: 'Review KvK & btw-id basics before freelance work',
        topic: 'Invoicing & compliance',
        description: 'Ensure invoices include KvK number, btw-id, and 14–30 day payment terms.',
      },
    ],
  },
  Sweden: {
    country: 'Sweden',
    overview:
      'Educational overview of Swedish personal/coordination numbers, collective agreements (kollektivavtal), and BankID.',
    workAuthorizationNote:
      'Confirm work eligibility rules with Migrationsverket or Arbetsförmedlingen advisors.',
    contractEssentials: [
      'Many Swedish employers follow collective agreements (kollektivavtal) establishing occupational pensions, overtime rules, and parental top-ups.',
    ],
    bankingAndInvoicing: [
      'Receiving a bank account and BankID simplifies payroll, tax filings with Skatteverket, and digital contract signing.',
    ],
    checklist: [
      {
        id: 'se-1',
        title: 'Clarify coordination number / personnummer requirements',
        topic: 'Employment documentation',
        description: 'Needed for Skatteverket tax registration and employer payroll.',
      },
      {
        id: 'se-2',
        title: 'Request basic payment account and digital ID guidance',
        topic: 'Banking access',
        description: 'Ask local bank branches about statutory basic account procedures.',
      },
      {
        id: 'se-3',
        title: 'Check whether your offer includes a kollektivavtal',
        topic: 'Understanding employment contracts',
        description: 'Collective agreements govern pension contributions and annual leave.',
      },
    ],
  },
  'Remote / International': {
    country: 'Remote / International',
    overview:
      'Best practices for cross-border remote employment, Employer of Record (EoR) contracts, multi-currency payments, and contractor invoicing.',
    workAuthorizationNote:
      'Remote work performed while physically residing in a host country is generally subject to that country’s residency, tax, and work-permission rules.',
    contractEssentials: [
      'Distinguish clearly between Employer of Record (EoR) full-time employment and independent B2B contractor agreements.',
      'Ensure contracts specify currency, payment schedule (e.g., Net 15 / Net 30), intellectual property scope, and governing jurisdiction.',
    ],
    bankingAndInvoicing: [
      'Use compliant international invoicing templates listing service period, hourly/milestone breakdown, SWIFT/IBAN or payment platform details.',
      'Reserve 20%–35% of gross contractor income in a separate account for local income tax and social contributions.',
    ],
    checklist: [
      {
        id: 'rm-1',
        title: 'Verify local tax and residency compliance for remote work',
        topic: 'Professional compliance',
        description: 'Check local rules on receiving foreign contractor income in your country of residence.',
      },
      {
        id: 'rm-2',
        title: 'Set up compliant multi-currency payment & IBAN receiving account',
        topic: 'Payment readiness',
        description: 'Compare FX fees, wire settlement times, and local withdrawal support.',
      },
      {
        id: 'rm-3',
        title: 'Prepare a standardized international B2B invoice template',
        topic: 'Invoicing',
        description: 'Include invoice ID, issue/due dates, currency, itemized deliverables, and tax note.',
      },
      {
        id: 'rm-4',
        title: 'Review Scope of Work, IP, and termination notice clauses',
        topic: 'Understanding employment contracts',
        description: 'Protect yourself against unpaid scope creep and unclear payment milestones.',
      },
    ],
  },
};

export const DEMO_USERS: UserProfile[] = [
  {
    id: 'demo-seeker-1',
    fullName: 'Layla Al-Mansoor',
    email: 'layla.demo@talentbridge.org',
    role: 'job_seeker',
    country: 'Germany',
    professionalField: 'Software Development',
    educationLevel: "Bachelor's Degree",
    yearsExperience: 5,
    headline: 'Full-Stack TypeScript & Cloud Systems Engineer | 5+ Years Experience',
    bio: 'Previously led web platform modernization for regional logistics teams. Experienced in React, TypeScript, Node.js, PostgreSQL, and accessible UI architecture. Actively aligning academic credentials for the European tech market.',
    skills: [
      { id: 'sk-1', name: 'TypeScript', category: 'technical', proficiency: 'Advanced' },
      { id: 'sk-2', name: 'React', category: 'technical', proficiency: 'Advanced' },
      { id: 'sk-3', name: 'PostgreSQL', category: 'technical', proficiency: 'Intermediate' },
      { id: 'sk-4', name: 'REST APIs', category: 'technical', proficiency: 'Advanced' },
      { id: 'sk-5', name: 'Agile Delivery', category: 'professional', proficiency: 'Advanced' },
      { id: 'sk-6', name: 'Arabic', category: 'language', proficiency: 'Native / Fluent' },
      { id: 'sk-7', name: 'English', category: 'language', proficiency: 'Advanced' },
      { id: 'sk-8', name: 'German', category: 'language', proficiency: 'Intermediate' },
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'B.Sc. in Computer Engineering',
        institution: 'University of Aleppo',
        country: 'Syria',
        fieldOfStudy: 'Computer & Systems Engineering',
        graduationYear: '2019',
        credentialType: 'degree',
        requiresRecognition: true,
        recognitionStatus: 'In progress',
        verificationSource: 'Self-declared',
        notes: 'Anabin H+ institution check completed; certified summary prepared.',
      },
      {
        id: 'edu-2',
        degree: 'Cloud Architecture & Modern Web Track',
        institution: 'European Digital Bridges Fellowship',
        country: 'Germany',
        fieldOfStudy: 'Cloud & Distributed Systems',
        graduationYear: '2025',
        credentialType: 'bridging_course',
        requiresRecognition: false,
        recognitionStatus: 'Completed',
        verificationSource: 'Self-declared',
        notes: 'Completed capstone project in multi-tenant web accessibility.',
      },
    ],
    experience: [
      {
        id: 'exp-1',
        title: 'Software Engineer',
        organization: ' Levant Logistics Systems',
        country: 'Jordan',
        startDate: '2020-03',
        endDate: '2024-08',
        description:
          'Built customer shipment dashboards, reduced API latency by 35%, and mentored 3 junior frontend engineers.',
      },
    ],
    portfolioLinks: [
      { id: 'pf-1', label: 'GitHub Portfolio', url: 'https://github.com/talentbridge-demo' },
      { id: 'pf-2', label: 'LinkedIn Profile', url: 'https://linkedin.com' },
    ],
    credentialChecklist: {
      'cred-1': 'Completed',
      'cred-2': 'Completed',
      'cred-3': 'In progress',
      'cred-4': 'In progress',
      'cred-5': 'Not started',
      'cred-6': 'Completed',
    },
    readinessChecklist: {
      'de-1': true,
      'de-2': true,
      'de-3': false,
      'de-4': false,
      'de-5': false,
    },
    preferredReadinessCountry: 'Germany',
    createdAt: '2026-09-12T10:00:00.000Z',
  },
  {
    id: 'demo-employer-1',
    fullName: 'Henrik Lindqvist',
    email: 'employer.demo@talentbridge.org',
    role: 'employer',
    country: 'Netherlands',
    professionalField: 'Project Management',
    educationLevel: "Master's Degree",
    yearsExperience: 9,
    headline: 'Talent Acquisition Lead · Inclusive Hiring Partner (Demo)',
    bio: 'Representing demonstrating hiring teams committed to skills-first evaluation and international onboarding support.',
    skills: [
      { id: 'sk-e1', name: 'Skills-Based Hiring', category: 'professional', proficiency: 'Advanced' },
      { id: 'sk-e2', name: 'Global Onboarding', category: 'professional', proficiency: 'Advanced' },
    ],
    education: [],
    experience: [],
    portfolioLinks: [],
    credentialChecklist: {},
    readinessChecklist: {},
    preferredReadinessCountry: 'Netherlands',
    createdAt: '2026-08-20T09:00:00.000Z',
  },
  {
    id: 'demo-mentor-1',
    fullName: 'Dr. Nadia Okafor',
    email: 'mentor.demo@talentbridge.org',
    role: 'mentor',
    country: 'United Kingdom',
    professionalField: 'Data Analysis',
    educationLevel: 'Doctorate (PhD / MD)',
    yearsExperience: 12,
    headline: 'Principal Data Strategist & Career Mentor (Demo)',
    bio: 'Guiding internationally trained analysts and engineers through portfolio translation, interview readiness, and UK/EU market entry.',
    skills: [
      { id: 'sk-m1', name: 'SQL', category: 'technical', proficiency: 'Advanced' },
      { id: 'sk-m2', name: 'Python', category: 'technical', proficiency: 'Advanced' },
      { id: 'sk-m3', name: 'Career Coaching', category: 'professional', proficiency: 'Advanced' },
    ],
    education: [],
    experience: [],
    portfolioLinks: [],
    credentialChecklist: {},
    readinessChecklist: {},
    preferredReadinessCountry: 'United Kingdom',
    createdAt: '2026-08-15T11:30:00.000Z',
  },
  {
    id: 'demo-admin-1',
    fullName: 'Platform Coordinator (Demo Admin)',
    email: 'admin.demo@talentbridge.org',
    role: 'admin',
    country: 'Remote / International',
    professionalField: 'Business Administration',
    educationLevel: "Master's Degree",
    yearsExperience: 8,
    headline: 'TalentBridge Demonstration Administrator',
    bio: 'Manages demonstration job listings, educational resource library entries, and mentorship matching queues in local Demo Mode.',
    skills: [],
    education: [],
    experience: [],
    portfolioLinks: [],
    credentialChecklist: {},
    readinessChecklist: {},
    preferredReadinessCountry: 'Remote / International',
    createdAt: '2026-08-01T08:00:00.000Z',
  },
];

export const INITIAL_JOBS: JobOpportunity[] = [
  {
    id: 'job-1',
    title: 'Frontend TypeScript Engineer',
    organization: 'Nordic Civic Tech Collective (Demo Employer)',
    country: 'Germany',
    location: 'Berlin / Remote in EU',
    workMode: 'Hybrid',
    jobType: 'Full-time',
    field: 'Software Development',
    experienceLevel: 'Mid',
    requiredSkills: ['TypeScript', 'React', 'REST APIs', 'Tailwind CSS', 'Accessibility'],
    description:
      'Demonstration listing: Join a distributed engineering squad building accessible municipal service portals. Skills-first assessment with structured onboarding and German language support.',
    deadline: '2026-12-20',
    isDemoListing: true,
    createdAt: '2026-11-01T09:00:00.000Z',
  },
  {
    id: 'job-2',
    title: 'Cloud Infrastructure & IT Support Specialist',
    organization: 'Meridian Open Systems (Demo Employer)',
    country: 'Netherlands',
    location: 'Amsterdam',
    workMode: 'Onsite',
    jobType: 'Full-time',
    field: 'Information Technology',
    experienceLevel: 'Mid',
    requiredSkills: ['Linux', 'Networking', 'Cloud Administration', 'Identity Management', 'Troubleshooting'],
    description:
      'Demonstration listing: Maintain internal cloud environments, endpoint security, and hybrid workplace infrastructure. Ideal for IT administrators transitioning international systems experience.',
    deadline: '2026-12-18',
    isDemoListing: true,
    createdAt: '2026-11-03T10:30:00.000Z',
  },
  {
    id: 'job-3',
    title: 'Applied Data & Impact Analyst',
    organization: 'Global Mobility Insights Lab (Demo Employer)',
    country: 'United Kingdom',
    location: 'London / Remote',
    workMode: 'Remote',
    jobType: 'Full-time',
    field: 'Data Analysis',
    experienceLevel: 'Mid',
    requiredSkills: ['SQL', 'Python', 'Data Visualization', 'Statistical Modeling', 'Excel'],
    description:
      'Demonstration listing: Analyze labor market integration outcomes and produce interactive quarterly dashboards for partner NGOs and municipal employment boards.',
    deadline: '2026-12-28',
    isDemoListing: true,
    createdAt: '2026-11-05T14:00:00.000Z',
  },
  {
    id: 'job-4',
    title: 'Digital Growth & Content Strategist',
    organization: 'Harbor Commerce Partners (Demo Employer)',
    country: 'Canada',
    location: 'Toronto',
    workMode: 'Hybrid',
    jobType: 'Full-time',
    field: 'Digital Marketing',
    experienceLevel: 'Entry',
    requiredSkills: ['SEO', 'Content Strategy', 'Google Analytics', 'Campaign Management', 'Copywriting'],
    description:
      'Demonstration listing: Support multilingual B2B outreach, search analytics, and editorial campaign planning for sustainable consumer brands.',
    deadline: '2026-12-15',
    isDemoListing: true,
    createdAt: '2026-11-06T08:15:00.000Z',
  },
  {
    id: 'job-5',
    title: 'Junior Financial Operations & Payroll Analyst',
    organization: 'ClearLedger Advisory Group (Demo Employer)',
    country: 'Germany',
    location: 'Frankfurt',
    workMode: 'Hybrid',
    jobType: 'Full-time',
    field: 'Finance',
    experienceLevel: 'Entry',
    requiredSkills: ['Financial Reconciliation', 'Excel', 'Invoicing', 'IFRS Basics', 'Budget Tracking'],
    description:
      'Demonstration listing: Assist with multi-currency accounts payable, reconciliation workflows, and monthly financial reporting while completing local accounting bridging modules.',
    deadline: '2026-12-22',
    isDemoListing: true,
    createdAt: '2026-11-07T11:00:00.000Z',
  },
  {
    id: 'job-6',
    title: 'Technical Project Coordinator',
    organization: 'BridgeWorks Infrastructure (Demo Employer)',
    country: 'Sweden',
    location: 'Stockholm',
    workMode: 'Onsite',
    jobType: 'Full-time',
    field: 'Project Management',
    experienceLevel: 'Mid',
    requiredSkills: ['Agile Delivery', 'Stakeholder Management', 'Risk Planning', 'Scheduling', 'Budgeting'],
    description:
      'Demonstration listing: Coordinate cross-functional engineering and municipal deployment milestones across public digital infrastructure teams.',
    deadline: '2026-12-30',
    isDemoListing: true,
    createdAt: '2026-11-08T13:45:00.000Z',
  },
  {
    id: 'job-7',
    title: 'Healthcare Operations & Patient Access Coordinator',
    organization: 'CareLink Community Clinics (Demo Employer)',
    country: 'United Kingdom',
    location: 'Manchester',
    workMode: 'Onsite',
    jobType: 'Full-time',
    field: 'Healthcare Administration',
    experienceLevel: 'Mid',
    requiredSkills: ['Healthcare Scheduling', 'Electronic Health Records', 'Patient Coordination', 'Compliance', 'Arabic'],
    description:
      'Demonstration listing: Non-clinical healthcare administration role ideal for internationally trained clinicians or health managers building host-country health system familiarity.',
    deadline: '2026-12-19',
    isDemoListing: true,
    createdAt: '2026-11-10T09:20:00.000Z',
  },
  {
    id: 'job-8',
    title: 'Community Integration Program Officer',
    organization: 'NewRoots Civic Alliance (Demo Employer)',
    country: 'Canada',
    location: 'Vancouver',
    workMode: 'Hybrid',
    jobType: 'Part-time',
    field: 'Community Development',
    experienceLevel: 'Entry',
    requiredSkills: ['Community Outreach', 'Workshop Facilitation', 'Case Documentation', 'Cross-Cultural Communication'],
    description:
      'Demonstration listing: Facilitate peer networking circles, employer info sessions, and local career orientation workshops for newly arrived professionals.',
    deadline: '2026-12-24',
    isDemoListing: true,
    createdAt: '2026-11-12T15:10:00.000Z',
  },
  {
    id: 'job-9',
    title: 'Humanitarian Supply Chain & Logistics Officer',
    organization: 'ReliefNet Field Operations (Demo Employer)',
    country: 'Jordan',
    location: 'Amman / Regional Travel',
    workMode: 'Onsite',
    jobType: 'Contract',
    field: 'Humanitarian Work',
    experienceLevel: 'Senior',
    requiredSkills: ['Procurement', 'Supply Chain', 'Donor Reporting', 'Inventory Systems', 'Risk Mitigation'],
    description:
      'Demonstration listing: Oversee regional relief procurement pipelines, warehouse audits, and partner compliance reporting across multi-agency programs.',
    deadline: '2026-12-27',
    isDemoListing: true,
    createdAt: '2026-11-14T10:00:00.000Z',
  },
  {
    id: 'job-10',
    title: 'STEM Curriculum & Adult Learning Specialist',
    organization: 'OpenPathways Academy (Demo Employer)',
    country: 'Remote / International',
    location: 'Remote',
    workMode: 'Remote',
    jobType: 'Part-time',
    field: 'Education',
    experienceLevel: 'Mid',
    requiredSkills: ['Curriculum Design', 'Instructional Coaching', 'LMS Administration', 'Mathematics', 'English'],
    description:
      'Demonstration listing: Design practical digital literacy and technical bridging modules for adult career-transition learners across multiple time zones.',
    deadline: '2027-01-05',
    isDemoListing: true,
    createdAt: '2026-11-15T12:00:00.000Z',
  },
  {
    id: 'job-11',
    title: 'Operations & Business Administration Associate',
    organization: 'Solstice Sustainable Ventures (Demo Employer)',
    country: 'Netherlands',
    location: 'Rotterdam',
    workMode: 'Hybrid',
    jobType: 'Full-time',
    field: 'Business Administration',
    experienceLevel: 'Entry',
    requiredSkills: ['Operations Management', 'Vendor Coordination', 'Documentation', 'Excel', 'Client Support'],
    description:
      'Demonstration listing: Support executive scheduling, vendor onboarding, contract archiving, and cross-team operational readiness.',
    deadline: '2026-12-29',
    isDemoListing: true,
    createdAt: '2026-11-16T09:40:00.000Z',
  },
  {
    id: 'job-12',
    title: 'Backend Platform & API Engineer',
    organization: 'Veridian FinTech Labs (Demo Employer)',
    country: 'Remote / International',
    location: 'Remote (EMEA Time Zones)',
    workMode: 'Remote',
    jobType: 'Full-time',
    field: 'Software Development',
    experienceLevel: 'Senior',
    requiredSkills: ['Node.js', 'TypeScript', 'PostgreSQL', 'REST APIs', 'Security'],
    description:
      'Demonstration listing: Architect reliable multi-currency payout APIs and compliance ledgers with comprehensive documentation and asynchronous collaboration.',
    deadline: '2027-01-10',
    isDemoListing: true,
    createdAt: '2026-11-18T16:20:00.000Z',
  },
];

export const INITIAL_MENTORS: MentorProfile[] = [
  {
    id: 'mentor-1',
    name: 'Dr. Nadia Okafor',
    roleTitle: 'Principal Data Strategist',
    organization: 'CivicMetrics UK (Demo Mentor)',
    professionalArea: 'Data Analysis',
    yearsExperience: 12,
    country: 'United Kingdom',
    languages: ['English', 'Yoruba'],
    bio: 'Helps international analysts translate academic statistics and regional reporting projects into clear, outcome-driven portfolios for UK and European employers.',
    skills: ['SQL', 'Python', 'Portfolio Review', 'Technical Interviews', 'Data Storytelling'],
    availability: 'Available',
    isDemoMentor: true,
  },
  {
    id: 'mentor-2',
    name: 'Markus Weber',
    roleTitle: 'Staff Frontend Architect',
    organization: 'CloudWerk Berlin (Demo Mentor)',
    professionalArea: 'Software Development',
    yearsExperience: 11,
    country: 'Germany',
    languages: ['German', 'English'],
    bio: 'Provides mock system design and TypeScript/React code reviews, plus practical advice on navigating German tech hiring without a local degree.',
    skills: ['TypeScript', 'React', 'System Design', 'Code Review', 'German Tech Hiring'],
    availability: 'Available',
    isDemoMentor: true,
  },
  {
    id: 'mentor-3',
    name: 'Samira Haddad',
    roleTitle: 'Senior Humanitarian Program Director',
    organization: 'Global Aid Partners (Demo Mentor)',
    professionalArea: 'Humanitarian Work',
    yearsExperience: 14,
    country: 'Jordan',
    languages: ['Arabic', 'English', 'French'],
    bio: 'Advises displaced project managers and field coordinators on transitioning into international NGO headquarters, donor compliance, and monitoring & evaluation.',
    skills: ['Project Management', 'Donor Compliance', 'M&E', 'Grant Writing', 'Leadership'],
    availability: 'Available',
    isDemoMentor: true,
  },
  {
    id: 'mentor-4',
    name: 'Claire Vermeulen',
    roleTitle: 'Hospital Operations Lead',
    organization: 'Delta Care Network (Demo Mentor)',
    professionalArea: 'Healthcare Administration',
    yearsExperience: 10,
    country: 'Netherlands',
    languages: ['Dutch', 'English'],
    bio: 'Supports internationally trained medical and nursing graduates exploring non-clinical healthcare administration while completing statutory language & licensing pathways.',
    skills: ['Healthcare Administration', 'Credential Pathways', 'Hospital Systems', 'Career Transition'],
    availability: 'Limited slots',
    isDemoMentor: true,
  },
  {
    id: 'mentor-5',
    name: 'David Chen',
    roleTitle: 'Finance & Compliance Controller',
    organization: 'NorthStar Treasury (Demo Mentor)',
    professionalArea: 'Finance',
    yearsExperience: 9,
    country: 'Canada',
    languages: ['English', 'Mandarin'],
    bio: 'Coaches accounting and finance professionals on bridging IFRS experience to Canadian CPA pathways, corporate treasury, and payroll operations.',
    skills: ['Financial Reporting', 'IFRS', 'Payroll', 'Invoicing', 'CPA Bridging'],
    availability: 'Available',
    isDemoMentor: true,
  },
  {
    id: 'mentor-6',
    name: 'Amina Diallo',
    roleTitle: 'Head of Remote People Operations',
    organization: 'Distributed Works (Demo Mentor)',
    professionalArea: 'Business Administration',
    yearsExperience: 8,
    country: 'France',
    languages: ['French', 'English'],
    bio: 'Specializes in asynchronous remote work readiness, international contractor agreements, and compelling LinkedIn/CV positioning.',
    skills: ['Remote Work', 'CV Strategy', 'Contract Review', 'Operations'],
    availability: 'Available',
    isDemoMentor: true,
  },
  {
    id: 'mentor-7',
    name: 'Tomasz Kowalski',
    roleTitle: 'Cloud Security & IT Manager',
    organization: 'Baltic Systems (Demo Mentor)',
    professionalArea: 'Information Technology',
    yearsExperience: 13,
    country: 'Sweden',
    languages: ['Polish', 'English', 'Swedish'],
    bio: 'Guides network engineers and IT specialists toward globally portable cloud and cybersecurity certifications and entry routes in Nordic markets.',
    skills: ['Cloud Security', 'Linux', 'AWS', 'ITIL', 'Certification Planning'],
    availability: 'Limited slots',
    isDemoMentor: true,
  },
  {
    id: 'mentor-8',
    name: 'Elena Morales',
    roleTitle: 'Director of Digital Learning',
    organization: 'OpenPathways (Demo Mentor)',
    professionalArea: 'Education',
    yearsExperience: 10,
    country: 'Remote / International',
    languages: ['Spanish', 'English'],
    bio: 'Mentors teachers, university lecturers, and instructional designers on adapting pedagogical backgrounds into corporate L&D and EdTech roles.',
    skills: ['Curriculum Design', 'EdTech', 'Instructional Design', 'Public Speaking'],
    availability: 'Available',
    isDemoMentor: true,
  },
];

export const INITIAL_RESOURCES: ResourceArticle[] = [
  {
    id: 'res-1',
    title: 'Translating International Experience into an ATS-Ready CV',
    description:
      'How to reframe regional job titles, quantify achievements without familiar employer brands, and structure a crisp two-page CV.',
    category: 'CV Writing',
    readingTime: '6 min read',
    content: [
      'When hiring managers in a new country scan a CV, unfamiliar company names or local job titles can obscure the true seniority of your work. Lead each role with a concise one-line context note describing the organization size, sector, and scope.',
      'Replace duty-based bullet points ("Responsible for managing budgets") with action-plus-outcome statements ("Managed $420K annual logistics budget across 4 regional hubs, reducing vendor delays by 18%").',
      'Include a dedicated "International Credentials & Equivalency" line summarizing your degree field alongside any completed or in-progress recognition assessments.',
    ],
    keyTakeaways: [
      'Add a 1-line organization context note when the employer is based outside the hiring country.',
      'Use standard international equivalents alongside original degree titles.',
      'Prioritize measurable outcomes, tools, and team scale in the first three bullets.',
    ],
  },
  {
    id: 'res-2',
    title: 'Mastering Behavioral Interviews Using the STAR Method',
    description:
      'Structure clear, confident answers to cross-cultural interview questions about teamwork, problem solving, and adaptability.',
    category: 'Interview Preparation',
    readingTime: '7 min read',
    content: [
      'Behavioral interviews evaluate how you handled real workplace challenges rather than abstract theory. The Situation-Task-Action-Result (STAR) framework keeps answers concise—typically 90 to 120 seconds.',
      'Spend 70% of your answer on the Action you personally took and the Result achieved. Avoid rushing through complex project background.',
      'Prepare five versatile stories covering: technical problem solving, cross-team conflict resolution, learning a new system quickly, delivering under resource constraints, and mentoring others.',
    ],
    keyTakeaways: [
      'Keep Situation and Task under 30 seconds combined.',
      'Explicitly state "I" instead of only "we" when explaining your contribution.',
      'End with a quantifiable outcome or concrete lesson applied afterward.',
    ],
  },
  {
    id: 'res-3',
    title: 'Navigating ENIC-NARIC, WES, and Anabin Credential Evaluations',
    description:
      'A practical roadmap for checking whether your university is recognized, preparing course descriptions, and avoiding duplicate coursework.',
    category: 'Credential Recognition',
    readingTime: '8 min read',
    content: [
      'Before paying for formal credential evaluations, check public databases such as Anabin (Germany) or official national ENIC-NARIC directories to see how your institution and degree class are categorized.',
      'Distinguish between regulated professions (such as medicine, law, civil engineering, and K–12 teaching), which require statutory licensing, and unregulated sectors (software, data, marketing, project management), where employers evaluate skills directly.',
      'If original transcripts are inaccessible, look into the UNESCO Qualifications Passport or structured assessment interviews offered by national recognition agencies.',
    ],
    keyTakeaways: [
      'Check whether your profession is legally regulated before starting full licensing.',
      'Keep digital scans of syllabi, graduation certificates, and thesis abstracts organized.',
      'Bridge targeted knowledge gaps with short certificates rather than repeating degrees.',
    ],
  },
  {
    id: 'res-4',
    title: 'Getting Paid Across Borders: Invoicing, IBANs, and Tax Reserves',
    description:
      'Essential financial readiness habits for freelancers, remote contractors, and newly employed professionals opening their first host-country bank account.',
    category: 'Financial Literacy',
    readingTime: '6 min read',
    content: [
      'Understanding the gap between gross contract rate and net take-home income prevents unexpected tax shortfalls at year-end. Contractors should transfer 25%–30% of every invoice payment into a dedicated tax reserve.',
      'Every compliant B2B invoice should contain a sequential invoice number, your full legal name and tax/registration identifier, client legal entity details, itemized deliverables, currency, and explicit payment due date.',
      'When opening a host-country bank account, ask about statutory "basic payment accounts" designed to ensure residents can receive wages even with limited local credit history.',
    ],
    keyTakeaways: [
      'Separate gross contractor revenue from tax and social contribution reserves.',
      'Use standardized sequential invoice numbers and clear payment terms (Net 15 or Net 30).',
      'Compare FX conversion spreads before accepting cross-currency payouts.',
    ],
  },
  {
    id: 'res-5',
    title: 'Async Communication Excellence for Distributed Remote Teams',
    description:
      'Write crisp status updates, structured pull requests, and clear Slack/Teams messages that build immediate trust in remote roles.',
    category: 'Remote Work',
    readingTime: '5 min read',
    content: [
      'In distributed organizations, written clarity replaces hallway visibility. Lead messages with the decision needed, key context in bullet points, and proposed next steps.',
      'Protect deep work while remaining responsive by setting explicit core overlap hours and summarizing meeting outcomes in shared notes.',
    ],
    keyTakeaways: [
      'Put the conclusion or question in the first sentence of any async update.',
      'Document decisions publicly in team channels rather than private DMs.',
      'Use timezone-aware scheduling links when coordinating across regions.',
    ],
  },
  {
    id: 'res-6',
    title: 'Building a Proof-of-Work Portfolio When Local References Are Limited',
    description:
      'Use open-source contributions, sanitized case studies, and interactive demos to prove senior capability to new employers.',
    category: 'Digital Skills',
    readingTime: '6 min read',
    content: [
      'When previous employers cannot easily be reached for phone reference checks, tangible work samples bridge the trust gap immediately.',
      'Engineers can publish clean repositories with architecture READMEs; analysts can build public dashboards on open civic datasets; project managers can share anonymized risk matrices and delivery retrospectives.',
    ],
    keyTakeaways: [
      'Focus on 2–3 deep, well-documented case studies rather than 15 shallow links.',
      'Explain trade-offs, constraints, and measurable impact in every project summary.',
    ],
  },
  {
    id: 'res-7',
    title: 'Informational Interviews: Building a Professional Network from Scratch',
    description:
      'Outreach templates and conversation frameworks for connecting with peers and hiring leads respectfully without asking directly for a job.',
    category: 'Professional Networking',
    readingTime: '5 min read',
    content: [
      'Over 60% of mid-to-senior roles are filled through referrals or warm introductions. Yet cold messages asking "Do you have a job?" rarely receive replies.',
      'Instead, request a 15-minute informational chat focused on learning how your field operates locally—which certifications matter, what tools teams use, and how roles are structured.',
    ],
    keyTakeaways: [
      'Keep initial outreach under 90 words and cite one specific shared interest.',
      'Ask for industry insight and feedback, never a job on the first message.',
      'Follow up within 24 hours with a brief thank-you note.',
    ],
  },
  {
    id: 'res-8',
    title: 'Cross-Cultural Workplace Communication & Direct Feedback',
    description:
      'Navigating differences in hierarchy, directness, meeting participation, and salary negotiation across European and North American teams.',
    category: 'Communication',
    readingTime: '6 min read',
    content: [
      'In flat organizational cultures (common in the Netherlands, Germany, Nordics, and tech startups), asking clarifying questions early is viewed as ownership rather than weakness.',
      'Learn how direct feedback is delivered and received—often focused strictly on the deliverable rather than personal critique.',
    ],
    keyTakeaways: [
      'Flag blockers early with proposed mitigation options.',
      'Confirm verbal agreements with a short written recap.',
    ],
  },
  {
    id: 'res-9',
    title: 'From Freelance Consulting to Registered Micro-Business',
    description:
      'Testing market demand with small consulting engagements before registering a formal sole proprietorship or digital services practice.',
    category: 'Entrepreneurship',
    readingTime: '7 min read',
    content: [
      'Many displaced specialists—translators, graphic designers, software developers, bookkeepers—generate early income through independent consulting while pursuing long-term roles.',
      'Validate one clear service package with fixed scope and pricing before investing in complex legal entities, and verify local business registration thresholds first.',
    ],
    keyTakeaways: [
      'Define a clear packaged deliverable with transparent timeline and fee.',
      'Always use written agreements outlining revisions, payment milestones, and IP.',
    ],
  },
  {
    id: 'res-10',
    title: 'Designing a 90-Day Career Transition & Bridging Plan',
    description:
      'Break a daunting career restart into weekly milestones across credential prep, targeted applications, skill gaps, and mentorship.',
    category: 'Career Development',
    readingTime: '5 min read',
    content: [
      'Applying blindly to 100 mismatched listings causes burnout. Divide each week into four focused blocks: 40% tailored applications, 25% skill bridging & portfolio artifacts, 20% networking & mentorship, and 15% credential/readiness administration.',
    ],
    keyTakeaways: [
      'Prioritize roles with 65%+ skills match and tailor your CV summary for each.',
      'Track applications, feedback, and skill gaps systematically.',
    ],
  },
];

export const INITIAL_NETWORKING_POSTS: NetworkingPost[] = [
  {
    id: 'post-1',
    authorName: 'Layla Al-Mansoor',
    authorRole: 'Software Engineer · Germany',
    circle: 'Software & Cloud Engineering',
    title: 'Preparing Anabin degree comparison alongside technical portfolio',
    body: 'Sharing my workflow for pairing an Anabin printout with a concise 2-page GitHub case study packet—several Berlin engineering leads appreciated having both ready during screening.',
    repliesCount: 4,
    createdAt: '2026-11-20T14:20:00.000Z',
  },
  {
    id: 'post-2',
    authorName: 'Dr. Nadia Okafor',
    authorRole: 'Mentor · Data Analysis (UK)',
    circle: 'Data & Analytics Circle',
    title: 'Open office hours: SQL & Business Intelligence portfolio critiques',
    body: 'If you are transitioning regional finance or academic research backgrounds into Data Analyst roles, share your dashboard link in mentorship requests for structured feedback.',
    repliesCount: 7,
    createdAt: '2026-11-22T09:10:00.000Z',
  },
  {
    id: 'post-3',
    authorName: 'Claire Vermeulen',
    authorRole: 'Mentor · Healthcare Admin (NL)',
    circle: 'Healthcare Pathways',
    title: 'Bridge roles in clinical operations while completing language certification',
    body: 'Many internationally trained physicians and nurses succeed first in health data coordination, clinic operations, or patient access roles before completing statutory board exams.',
    repliesCount: 5,
    createdAt: '2026-11-24T11:45:00.000Z',
  },
];

export const INITIAL_ACTIVITY: PlatformActivityItem[] = [
  {
    id: 'act-1',
    action: 'Submitted application for Frontend TypeScript Engineer',
    actor: 'Layla Al-Mansoor',
    category: 'Application',
    timestamp: '2026-11-25T16:40:00.000Z',
  },
  {
    id: 'act-2',
    action: 'Requested mentorship session on Technical Interviews',
    actor: 'Layla Al-Mansoor',
    category: 'Mentorship',
    timestamp: '2026-11-24T10:15:00.000Z',
  },
  {
    id: 'act-3',
    action: 'Published demonstration listing: Backend Platform & API Engineer',
    actor: 'Henrik Lindqvist',
    category: 'Listing',
    timestamp: '2026-11-18T16:20:00.000Z',
  },
  {
    id: 'act-4',
    action: 'Added resource guide: Getting Paid Across Borders',
    actor: 'Platform Coordinator',
    category: 'Resource',
    timestamp: '2026-11-15T09:00:00.000Z',
  },
];
