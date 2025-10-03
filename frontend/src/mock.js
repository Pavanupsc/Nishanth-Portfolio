// Mock data for Nishanth's PM Portfolio

export const profileData = {
  name: "Nishanth Vallapu",
  title: "Technical Product Manager",
  credentials: "CSPO & PMP",
  headline: "AI-Powered SaaS & Fintech Product Leader",
  location: "Plano, TX",
  email: "nishanthvr94@gmail.com",
  phone: "+1(551) 580-2970",
  linkedin: "https://www.linkedin.com/in/nishanth-r-vallapu",
  summary: "Technical Product Manager with over 8 years of experience driving innovation in SaaS, fintech, retail and e-commerce. Proven track record of building AI-powered platforms, leading cross-functional teams of 20+, and delivering products that improve adoption, efficiency and business outcomes.",
  yearsExperience: 8,
  teamsLed: "20+",
  productsLaunched: 12
};

export const caseStudies = [
  {
    id: 1,
    title: "ImmiHub",
    subtitle: "AI-Powered Immigration Compliance Platform",
    company: "Symantrix Inc.",
    role: "Sr. Product Manager",
    timeline: "June 2024 - Present",
    category: "SaaS | AI | Compliance",
    tagline: "Transforming immigration compliance with AI automation and real-time tracking",
    
    challenge: "International students and H1B professionals face complex, time-consuming immigration processes with manual paperwork, lack of real-time status tracking, and high risk of compliance errors. The market lacked an intuitive, automated solution.",
    
    approach: [
      {
        phase: "Discovery & Research",
        description: "Conducted in-depth research with 40+ international students and H1B professionals to identify pain points",
        outcome: "Identified 30% reduction opportunity in onboarding friction"
      },
      {
        phase: "Strategy & Planning",
        description: "Outlined platform strategy supporting compliance, taxes, and visa workflows with AI automation",
        outcome: "Defined roadmap targeting 500+ beta users in Phase 1"
      },
      {
        phase: "Development & Execution",
        description: "Collaborated with engineering to build hybrid mobile app (Vue.js, Ionic, .NET Core) on Azure",
        outcome: "Achieved 95% completion of Phase 1 milestones"
      },
      {
        phase: "Go-to-Market",
        description: "Prepared investor materials including pitch decks and SAFE notes",
        outcome: "Secured early funding discussions"
      }
    ],
    
    impact: [
      { metric: "30%", label: "Reduction in Onboarding Friction" },
      { metric: "95%", label: "Phase 1 Milestone Completion" },
      { metric: "500+", label: "Target Beta Users" },
      { metric: "AI-Powered", label: "Compliance Automation" }
    ],
    
    techStack: ["Vue.js", "Ionic", ".NET Core", "Azure", "AI/ML", "Real-time Tracking"],
    
    keyFeatures: [
      "AI-powered document processing and verification",
      "Real-time immigration status tracking",
      "Automated compliance reminders and workflows",
      "Tax filing integration for visa holders",
      "Intuitive mobile-first UX design"
    ],
    
    testimonial: {
      text: "ImmiHub represents a breakthrough in immigration tech, combining AI automation with user-centric design.",
      author: "Product Team Lead"
    }
  },
  {
    id: 2,
    title: "AI Candidate Verification Platform",
    subtitle: "Intelligent Compliance & Screening System",
    company: "Symantrix Inc.",
    role: "Product Manager",
    timeline: "Nov 2024 - May 2025",
    category: "AI | Compliance | SaaS",
    tagline: "Cutting manual screening time by 80% with AI-powered verification",
    
    challenge: "Recruiters spent 3+ hours per candidate on manual verification, facing high rates of fraudulent submissions and compliance risks. The process was slow, error-prone, and scaled poorly.",
    
    approach: [
      {
        phase: "Problem Definition",
        description: "Analyzed recruiter workflows and identified bottlenecks in candidate verification",
        outcome: "Mapped 3-hour manual process across resume, ID, and immigration checks"
      },
      {
        phase: "Solution Design",
        description: "Designed three-stage AI workflow using OCR and OpenAI APIs for forgery detection",
        outcome: "Achieved 95%+ accuracy in flagged cases"
      },
      {
        phase: "Compliance Framework",
        description: "Established GDPR/I-9/EEOC security framework with encryption and audit trails",
        outcome: "100% compliance readiness for audits"
      },
      {
        phase: "Launch & Optimization",
        description: "Delivered real-time dashboards and compliance reports",
        outcome: "25% improvement in recruiter productivity"
      }
    ],
    
    impact: [
      { metric: "80%", label: "Reduction in Screening Time" },
      { metric: "40%", label: "Decrease in Fraud Cases" },
      { metric: "95%+", label: "Accuracy in Detection" },
      { metric: "25%", label: "Boost in Productivity" }
    ],
    
    techStack: ["OpenAI API", "OCR", "Python", "React", "PostgreSQL", "Encryption"],
    
    keyFeatures: [
      "Three-stage verification workflow (Resume to ID to Immigration)",
      "AI-powered forgery detection and consistency checks",
      "Real-time compliance dashboards",
      "Automated audit trail generation",
      "GDPR/I-9/EEOC compliant architecture"
    ],
    
    testimonial: {
      text: "This platform transformed our hiring process, saving countless hours while improving quality and compliance.",
      author: "Recruiting Operations Manager"
    }
  }
];

export const experience = [
  {
    company: "Symantrix Inc.",
    role: "Sr. Product Manager",
    period: "June 2024 - Present",
    description: "Leading ImmiHub, an AI-powered immigration compliance platform",
    achievements: [
      "Reduced onboarding friction by 30% through user research with 40+ professionals",
      "Achieved 95% completion of Phase 1 milestones on hybrid mobile app",
      "Prepared investor materials supporting early funding discussions"
    ]
  },
  {
    company: "Symantrix Inc.",
    role: "Product Manager",
    period: "Nov 2024 - May 2025",
    description: "Built AI-powered candidate verification and compliance platform",
    achievements: [
      "Cut manual screening time by 80% (3 hrs to under 30 mins)",
      "Reduced fraudulent submissions by 40%",
      "Improved recruiter productivity by 25%"
    ]
  },
  {
    company: "CMS Energy",
    role: "Associate Product Manager | Scrum Master",
    period: "Aug 2022 - Sep 2024",
    description: "Enhanced mobile app and IT asset management systems",
    achievements: [
      "Boosted mobile app daily usage by 20%, rating from 4.5 to 4.7",
      "Automated tracking for 10,000+ hardware and 20,000+ software licenses",
      "Reduced software costs by 25%"
    ]
  },
  {
    company: "Intuit",
    role: "Associate Product Manager",
    period: "Mar 2021 - Jul 2022",
    description: "Product management for QuickBooks & TurboTax",
    achievements: [
      "Defined requirements for QuickBooks Payroll automation",
      "Implemented ARPA (2021) tax law updates in TurboTax",
      "Cut payroll onboarding setup time by 25%"
    ]
  },
  {
    company: "Atlantic Union Bank",
    role: "Associate Product Manager",
    period: "Sep 2019 - Feb 2021",
    description: "Digital banking platform modernization",
    achievements: [
      "Contributed to 20% year-over-year increase in digital adoption",
      "Cut KYC/AML manual review time by 30%",
      "Partnered with major vendors (NCR, FIS, Fiserv, Plaid)"
    ]
  },
  {
    company: "FreshDirect",
    role: "Jr. Product Manager",
    period: "Jun 2018 - Aug 2019",
    description: "Mobile app features for same-day grocery delivery",
    achievements: [
      "Designed delivery slot scheduling reducing cart abandonment",
      "Added thousands of new SKUs to mobile app",
      "Refined delivery flows based on 100+ user feedback sessions"
    ]
  }
];

export const skills = {
  productStrategy: [
    { name: "Product Lifecycle Management", level: 95 },
    { name: "Roadmap Development", level: 95 },
    { name: "Agile & Lean Methods", level: 90 },
    { name: "OKR & KPI Tracking", level: 90 },
    { name: "Go-to-Market Strategy", level: 85 }
  ],
  frameworks: [
    { name: "RICE Prioritization", description: "Reach, Impact, Confidence, Effort framework for feature prioritization" },
    { name: "MoSCoW Method", description: "Must have, Should have, Could have, Won't have prioritization" },
    { name: "User Story Mapping", description: "Visualizing user journeys and product backlog" },
    { name: "Jobs-to-be-Done", description: "Understanding customer motivations and outcomes" },
    { name: "North Star Metric", description: "Defining and tracking core product success metrics" }
  ],
  technical: [
    { name: "Figma & Prototyping", level: 90 },
    { name: "Analytics (Mixpanel, GA4)", level: 85 },
    { name: "APIs & Integration", level: 80 },
    { name: "AI Tools & Automation", level: 85 },
    { name: "SQL & Data Analysis", level: 75 }
  ],
  leadership: [
    { name: "Cross-functional Team Leadership", level: 95 },
    { name: "Stakeholder Management", level: 90 },
    { name: "Agile Ceremonies", level: 95 },
    { name: "Remote Team Management", level: 85 }
  ]
};

export const education = [
  {
    degree: "Master of Science",
    field: "Management & Information Systems",
    institution: "New Jersey Institute of Technology",
    location: "Newark, NJ",
    year: "2017"
  },
  {
    degree: "Bachelor of Science",
    field: "Chemical Engineering",
    institution: "Osmania University",
    location: "Hyderabad, India",
    year: "2015"
  }
];

export const certifications = [
  { name: "AI Product Management", organization: "Hello PM/Cohort 47", year: "2025-2026" },
  { name: "CSPO Certificate", organization: "Scrum Alliance", year: "2019, 2025" },
  { name: "PMP Certification", organization: "Project Management Institute", year: "Active" },
  { name: "Software Product Management", organization: "Coursera", year: "2018" },
  { name: "Wharton Business Analytics", organization: "Wharton Online", year: "2017" }
];

export const testimonials = [
  {
    text: "Nishanth has an exceptional ability to balance user needs with business goals. His data-driven approach to product decisions consistently delivers results.",
    author: "Engineering Lead",
    company: "Symantrix Inc."
  },
  {
    text: "Working with Nishanth on the mobile app transformation was incredible. He brought clarity to complex requirements and kept the entire team aligned.",
    author: "Design Director",
    company: "CMS Energy"
  },
  {
    text: "His strategic thinking and execution excellence made a significant impact on our digital banking platform. A true product leader.",
    author: "VP of Product",
    company: "Atlantic Union Bank"
  }
];
