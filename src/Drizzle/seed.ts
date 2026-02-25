import db from "./db";
import {
  KCSEGradesTable,
  ProgrammesTable,
  SubjectsTable,
  ProgrammeSubjectRequirementsTable,
  StudentSubmissionsTable,
  StudentSubjectGradesTable,
  RecommendationsTable
} from "./schema";

async function seed() {
  console.log("🌱 Seeding Zetech Cluster database started...");
  console.log("==========================================");

  // ===========================
  // 1️⃣ KCSE GRADE POINTS
  // ===========================
  console.log("📊 Seeding KCSE grades...");
  await db.insert(KCSEGradesTable).values([
    { grade: "A", points: 12 },
    { grade: "A-", points: 11 },
    { grade: "B+", points: 10 },
    { grade: "B", points: 9 },
    { grade: "B-", points: 8 },
    { grade: "C+", points: 7 },
    { grade: "C", points: 6 },
    { grade: "C-", points: 5 },
    { grade: "D+", points: 4 },
    { grade: "D", points: 3 },
    { grade: "D-", points: 2 },
    { grade: "E", points: 1 },
  ]);

  // ===========================
  // 2️⃣ SUBJECTS
  // ===========================
  console.log("📚 Seeding subjects...");
  const subjects = [
    "Mathematics",
    "English",
    "Kiswahili",
    "Physics",
    "Chemistry",
    "Biology",
    "History",
    "Geography",
    "Business Studies",
    "Computer Studies",
    "Agriculture",
    "Home Science",
    "Art & Design",
    "Music",
    "French",
    "German",
    "Arabic",
    "CRE",
    "IRE",
    "HRE"
  ];

  await db.insert(SubjectsTable).values(
    subjects.map((s) => ({ subjectName: s }))
  );

  // ===========================
  // 3️⃣ PROGRAMMES (70+ Programmes)
  // ===========================
  console.log("🎓 Seeding 70+ programmes with complete details...");

  const programmes = [
    // ===== DEGREE PROGRAMMES (30) =====
    // STEM Degrees
    {
      name: "Bachelor of Science in Information Technology",
      code: "BIT-01",
      level: "Degree",
      cluster: "STEM",
      minPoints: 7,
      description: "Comprehensive program covering programming, networking, database systems, and IT infrastructure management.",
      duration: "4 years",
      careerOpportunities: "IT Consultant, Network Administrator, Systems Analyst, Database Administrator, IT Project Manager",
      entryRequirements: "Mean grade C+ and minimum C+ in Mathematics, C in English",
      tuitionFee: 180000,
      modeOfStudy: "Full Time",
      highlights: "Industry partnerships, Modern labs, Cisco certification track"
    },
    {
      name: "Bachelor of Science in Computer Science",
      code: "BCS-01",
      level: "Degree",
      cluster: "STEM",
      minPoints: 8,
      description: "Focus on algorithms, programming languages, artificial intelligence, and software development principles.",
      duration: "4 years",
      careerOpportunities: "Software Developer, AI Engineer, Systems Architect, Research Scientist, Game Developer",
      entryRequirements: "Mean grade B- and minimum B- in Mathematics, C+ in English",
      tuitionFee: 190000,
      modeOfStudy: "Full Time",
      highlights: "Research focus, AI lab, Industry projects"
    },
    {
      name: "Bachelor of Science in Software Engineering",
      code: "BSE-01",
      level: "Degree",
      cluster: "STEM",
      minPoints: 8,
      description: "Specialized program in software development, testing, maintenance, and project management.",
      duration: "4 years",
      careerOpportunities: "Software Engineer, Full Stack Developer, DevOps Engineer, Quality Assurance Lead",
      entryRequirements: "Mean grade B- and minimum B- in Mathematics, C+ in English, C in Physics",
      tuitionFee: 195000,
      modeOfStudy: "Full Time",
      highlights: "Agile methodologies, Capstone projects, Internship opportunities"
    },
    {
      name: "Bachelor of Science in Data Science",
      code: "BDS-01",
      level: "Degree",
      cluster: "STEM",
      minPoints: 8,
      description: "Study of big data analytics, machine learning, statistical modeling, and data visualization.",
      duration: "4 years",
      careerOpportunities: "Data Scientist, Data Analyst, Machine Learning Engineer, Business Intelligence Analyst",
      entryRequirements: "Mean grade B- and minimum B in Mathematics, B in Physics, B in English",
      tuitionFee: 200000,
      modeOfStudy: "Full Time",
      highlights: "Industry tools, Real-world datasets, Research projects"
    },
    {
      name: "Bachelor of Science in Cyber Security",
      code: "BCS-02",
      level: "Degree",
      cluster: "STEM",
      minPoints: 7,
      description: "Network security, ethical hacking, digital forensics, and information security management.",
      duration: "4 years",
      careerOpportunities: "Security Analyst, Ethical Hacker, Forensic Expert, CISO",
      entryRequirements: "Mean grade C+ and minimum C+ in Mathematics, C in English, C in Physics",
      tuitionFee: 185000,
      modeOfStudy: "Full Time",
      highlights: "Security lab, Certifications, Industry partnerships"
    },
    {
      name: "Bachelor of Science in Electrical Engineering",
      code: "BEE-01",
      level: "Degree",
      cluster: "STEM",
      minPoints: 7,
      description: "Power systems, electronics, telecommunications, and control systems engineering.",
      duration: "5 years",
      careerOpportunities: "Electrical Engineer, Power Systems Engineer, Telecommunications Engineer",
      entryRequirements: "Mean grade C+ and minimum C+ in Mathematics, C+ in Physics, C in Chemistry",
      tuitionFee: 210000,
      modeOfStudy: "Full Time",
      highlights: "Modern labs, Industry attachments, EBK accreditation"
    },
    {
      name: "Bachelor of Science in Mechanical Engineering",
      code: "BME-01",
      level: "Degree",
      cluster: "STEM",
      minPoints: 7,
      description: "Thermodynamics, fluid mechanics, manufacturing processes, and machine design.",
      duration: "5 years",
      careerOpportunities: "Mechanical Engineer, Production Engineer, Plant Engineer",
      entryRequirements: "Mean grade C+ and minimum C+ in Mathematics, C+ in Physics, C in Chemistry",
      tuitionFee: 210000,
      modeOfStudy: "Full Time",
      highlights: "Workshops, CAD labs, Industrial visits"
    },
    {
      name: "Bachelor of Science in Civil Engineering",
      code: "BCE-01",
      level: "Degree",
      cluster: "STEM",
      minPoints: 7,
      description: "Structural design, construction management, geotechnical engineering, and infrastructure development.",
      duration: "5 years",
      careerOpportunities: "Civil Engineer, Structural Engineer, Construction Manager",
      entryRequirements: "Mean grade C+ and minimum C+ in Mathematics, C+ in Physics, C in Chemistry",
      tuitionFee: 200000,
      modeOfStudy: "Full Time",
      highlights: "Design studios, Site visits, EBK accreditation"
    },
    {
      name: "Bachelor of Architecture",
      code: "BARCH-01",
      level: "Degree",
      cluster: "STEM",
      minPoints: 7,
      description: "Architectural design, building technology, urban planning, and sustainable design.",
      duration: "5 years",
      careerOpportunities: "Architect, Urban Planner, Interior Designer",
      entryRequirements: "Mean grade C+ and minimum C+ in Mathematics, C+ in Physics, B in Art & Design",
      tuitionFee: 220000,
      modeOfStudy: "Full Time",
      highlights: "Design studios, CAD labs, BORAQS accreditation"
    },
    {
      name: "Bachelor of Science in Biotechnology",
      code: "BBT-01",
      level: "Degree",
      cluster: "STEM",
      minPoints: 7,
      description: "Molecular biology, genetic engineering, bioinformatics, and industrial biotechnology.",
      duration: "4 years",
      careerOpportunities: "Biotechnologist, Research Scientist, Quality Control Analyst",
      entryRequirements: "Mean grade C+ and minimum C+ in Biology, C+ in Chemistry, C in Mathematics",
      tuitionFee: 175000,
      modeOfStudy: "Full Time",
      highlights: "Modern labs, Research projects, Industry links"
    },

    // Business Degrees
    {
      name: "Bachelor of Commerce",
      code: "BCOM-01",
      level: "Degree",
      cluster: "Business",
      minPoints: 7,
      description: "Comprehensive business education covering accounting, finance, marketing, and management.",
      duration: "4 years",
      careerOpportunities: "Accountant, Business Analyst, Marketing Manager, Financial Advisor",
      entryRequirements: "Mean grade C+ and minimum C in Mathematics, C in English, C in Business Studies",
      tuitionFee: 160000,
      modeOfStudy: "Full Time/Part Time",
      highlights: "KASNEB exemption, Industry speakers, Internships"
    },
    {
      name: "Bachelor of Business Administration",
      code: "BBA-01",
      level: "Degree",
      cluster: "Business",
      minPoints: 7,
      description: "Management principles, organizational behavior, strategic planning, and leadership.",
      duration: "4 years",
      careerOpportunities: "Business Administrator, Operations Manager, HR Manager",
      entryRequirements: "Mean grade C+ and minimum C in Mathematics, C in English, C in Business Studies",
      tuitionFee: 155000,
      modeOfStudy: "Full Time/Part Time",
      highlights: "Leadership workshops, Case studies, Industry projects"
    },
    {
      name: "Bachelor of Economics",
      code: "BECON-01",
      level: "Degree",
      cluster: "Business",
      minPoints: 7,
      description: "Microeconomics, macroeconomics, econometrics, and economic policy analysis.",
      duration: "4 years",
      careerOpportunities: "Economist, Policy Analyst, Economic Researcher, Financial Analyst",
      entryRequirements: "Mean grade C+ and minimum C+ in Mathematics, C in English, B in Economics",
      tuitionFee: 150000,
      modeOfStudy: "Full Time",
      highlights: "Data analysis tools, Research projects, Policy internships"
    },
    {
      name: "Bachelor of Finance",
      code: "BFIN-01",
      level: "Degree",
      cluster: "Business",
      minPoints: 7,
      description: "Corporate finance, investment analysis, risk management, and financial markets.",
      duration: "4 years",
      careerOpportunities: "Financial Analyst, Investment Banker, Portfolio Manager, Risk Analyst",
      entryRequirements: "Mean grade C+ and minimum C+ in Mathematics, C in English, C in Business Studies",
      tuitionFee: 165000,
      modeOfStudy: "Full Time",
      highlights: "Trading simulation, CFA pathway, Industry mentors"
    },
    {
      name: "Bachelor of Marketing",
      code: "BMKT-01",
      level: "Degree",
      cluster: "Business",
      minPoints: 7,
      description: "Consumer behavior, digital marketing, brand management, and market research.",
      duration: "4 years",
      careerOpportunities: "Marketing Manager, Brand Manager, Digital Marketer, Market Researcher",
      entryRequirements: "Mean grade C+ and minimum C in Mathematics, C in English, C in Business Studies",
      tuitionFee: 155000,
      modeOfStudy: "Full Time",
      highlights: "Digital tools, Agency visits, Live projects"
    },
    {
      name: "Bachelor of Human Resource Management",
      code: "BHRM-01",
      level: "Degree",
      cluster: "Business",
      minPoints: 7,
      description: "HR planning, recruitment, performance management, and labor relations.",
      duration: "4 years",
      careerOpportunities: "HR Manager, Recruitment Specialist, Training Manager, HR Consultant",
      entryRequirements: "Mean grade C+ and minimum C in Mathematics, C in English, C in Business Studies",
      tuitionFee: 150000,
      modeOfStudy: "Full Time",
      highlights: "IHRM accreditation, HR simulations, Industry attachments"
    },
    {
      name: "Bachelor of Accounting",
      code: "BACC-01",
      level: "Degree",
      cluster: "Business",
      minPoints: 7,
      description: "Financial accounting, auditing, taxation, and management accounting.",
      duration: "4 years",
      careerOpportunities: "Accountant, Auditor, Tax Consultant, Financial Controller",
      entryRequirements: "Mean grade C+ and minimum C+ in Mathematics, C in English, C in Business Studies",
      tuitionFee: 165000,
      modeOfStudy: "Full Time",
      highlights: "KASNEB exemption, Accounting software training, Internships"
    },
    {
      name: "Bachelor of Procurement",
      code: "BPROC-01",
      level: "Degree",
      cluster: "Business",
      minPoints: 7,
      description: "Supply chain management, procurement strategies, logistics, and contract management.",
      duration: "4 years",
      careerOpportunities: "Procurement Officer, Supply Chain Manager, Logistics Coordinator",
      entryRequirements: "Mean grade C+ and minimum C in Mathematics, C in English, C in Business Studies",
      tuitionFee: 150000,
      modeOfStudy: "Full Time",
      highlights: "KISM accreditation, Industry visits, ERP training"
    },
    {
      name: "Bachelor of Insurance",
      code: "BINS-01",
      level: "Degree",
      cluster: "Business",
      minPoints: 7,
      description: "Risk management, insurance principles, underwriting, and claims management.",
      duration: "4 years",
      careerOpportunities: "Insurance Agent, Underwriter, Risk Manager, Claims Adjuster",
      entryRequirements: "Mean grade C+ and minimum C in Mathematics, C in English, C in Business Studies",
      tuitionFee: 150000,
      modeOfStudy: "Full Time",
      highlights: "CII accreditation, Industry partnerships, Simulations"
    },
    {
      name: "Bachelor of Real Estate",
      code: "BRES-01",
      level: "Degree",
      cluster: "Business",
      minPoints: 7,
      description: "Property valuation, real estate development, property management, and investment analysis.",
      duration: "4 years",
      careerOpportunities: "Real Estate Agent, Valuer, Property Manager, Real Estate Developer",
      entryRequirements: "Mean grade C+ and minimum C in Mathematics, C in English, C in Geography",
      tuitionFee: 160000,
      modeOfStudy: "Full Time",
      highlights: "ISK accreditation, Site visits, Valuation projects"
    },

    // Arts & Social Sciences Degrees
    {
      name: "Bachelor of Law (LLB)",
      code: "LLB-01",
      level: "Degree",
      cluster: "Arts",
      minPoints: 8,
      description: "Legal principles, constitutional law, criminal law, and legal practice.",
      duration: "4 years",
      careerOpportunities: "Lawyer, Legal Advisor, Magistrate, Corporate Counsel",
      entryRequirements: "Mean grade B- and minimum B in English, B in History, B in CRE/IRE",
      tuitionFee: 210000,
      modeOfStudy: "Full Time",
      highlights: "Moot court, KSL accreditation, Internships"
    },
    {
      name: "Bachelor of Education (Science)",
      code: "BEDSC-01",
      level: "Degree",
      cluster: "Arts",
      minPoints: 7,
      description: "Teaching methodologies, curriculum development, and educational psychology for science subjects.",
      duration: "4 years",
      careerOpportunities: "High School Teacher, Education Officer, Curriculum Developer",
      entryRequirements: "Mean grade C+ and minimum C+ in two teaching subjects",
      tuitionFee: 145000,
      modeOfStudy: "Full Time",
      highlights: "Teaching practice, TSC accreditation, School partnerships"
    },
    {
      name: "Bachelor of Education (Arts)",
      code: "BEDAR-01",
      level: "Degree",
      cluster: "Arts",
      minPoints: 7,
      description: "Teaching methodologies, curriculum development, and educational psychology for arts subjects.",
      duration: "4 years",
      careerOpportunities: "High School Teacher, Education Officer, Curriculum Developer",
      entryRequirements: "Mean grade C+ and minimum C+ in two teaching subjects",
      tuitionFee: 140000,
      modeOfStudy: "Full Time",
      highlights: "Teaching practice, TSC accreditation, School partnerships"
    },
    {
      name: "Bachelor of Science in Nursing",
      code: "BNSG-01",
      level: "Degree",
      cluster: "Health",
      minPoints: 8,
      description: "Medical-surgical nursing, pediatric nursing, mental health, and community health.",
      duration: "4 years",
      careerOpportunities: "Registered Nurse, Nurse Educator, Nurse Manager, Clinical Nurse Specialist",
      entryRequirements: "Mean grade B- and minimum B in Biology, B in Chemistry, B in English",
      tuitionFee: 220000,
      modeOfStudy: "Full Time",
      highlights: "Clinical rotations, Simulation lab, Nursing council accreditation"
    },
    {
      name: "Bachelor of Pharmacy",
      code: "BPHARM-01",
      level: "Degree",
      cluster: "Health",
      minPoints: 8,
      description: "Pharmaceutical chemistry, pharmacology, clinical pharmacy, and pharmacy practice.",
      duration: "4 years",
      careerOpportunities: "Pharmacist, Pharmaceutical Researcher, Drug Inspector",
      entryRequirements: "Mean grade B- and minimum B in Biology, B in Chemistry, B in Mathematics",
      tuitionFee: 230000,
      modeOfStudy: "Full Time",
      highlights: "Pharmacy lab, Hospital rotations, Pharmacy council accreditation"
    },
    {
      name: "Bachelor of Nutrition and Dietetics",
      code: "BNUT-01",
      level: "Degree",
      cluster: "Health",
      minPoints: 7,
      description: "Clinical nutrition, community nutrition, food science, and diet therapy.",
      duration: "4 years",
      careerOpportunities: "Nutritionist, Dietitian, Food Scientist, Public Health Nutritionist",
      entryRequirements: "Mean grade C+ and minimum C+ in Biology, C+ in Chemistry, C in English",
      tuitionFee: 165000,
      modeOfStudy: "Full Time",
      highlights: "Nutrition clinics, Food labs, Hospital attachments"
    },
    {
      name: "Bachelor of Environmental Science",
      code: "BENV-01",
      level: "Degree",
      cluster: "STEM",
      minPoints: 7,
      description: "Environmental management, pollution control, conservation, and impact assessment.",
      duration: "4 years",
      careerOpportunities: "Environmental Officer, Conservationist, EIA Expert",
      entryRequirements: "Mean grade C+ and minimum C+ in Biology, C+ in Chemistry, C in Geography",
      tuitionFee: 160000,
      modeOfStudy: "Full Time",
      highlights: "Field studies, NEMA collaborations, Research projects"
    },
    {
      name: "Bachelor of Hospitality Management",
      code: "BHOSP-01",
      level: "Degree",
      cluster: "Arts",
      minPoints: 6,
      description: "Hotel operations, food production, event management, and hospitality marketing.",
      duration: "4 years",
      careerOpportunities: "Hotel Manager, Restaurant Manager, Event Planner, Catering Manager",
      entryRequirements: "Mean grade C and minimum C in English, C in Business Studies",
      tuitionFee: 150000,
      modeOfStudy: "Full Time",
      highlights: "Training restaurant, Industry placements, International internships"
    },
    {
      name: "Bachelor of Tourism Management",
      code: "BTOUR-01",
      level: "Degree",
      cluster: "Arts",
      minPoints: 6,
      description: "Tourism planning, destination management, tour operations, and sustainable tourism.",
      duration: "4 years",
      careerOpportunities: "Tourism Officer, Tour Operator, Destination Manager, Travel Consultant",
      entryRequirements: "Mean grade C and minimum C in English, C in Geography",
      tuitionFee: 145000,
      modeOfStudy: "Full Time",
      highlights: "Field trips, Industry links, Tour guide training"
    },
    {
      name: "Bachelor of Communication",
      code: "BCOMM-01",
      level: "Degree",
      cluster: "Arts",
      minPoints: 7,
      description: "Mass communication, media studies, public relations, and corporate communication.",
      duration: "4 years",
      careerOpportunities: "Communication Officer, PR Specialist, Corporate Communicator",
      entryRequirements: "Mean grade C+ and minimum B in English, B in Kiswahili",
      tuitionFee: 155000,
      modeOfStudy: "Full Time",
      highlights: "Media lab, Internships, Industry projects"
    },
    {
      name: "Bachelor of Journalism",
      code: "BJOUR-01",
      level: "Degree",
      cluster: "Arts",
      minPoints: 7,
      description: "News writing, broadcasting, digital journalism, and media ethics.",
      duration: "4 years",
      careerOpportunities: "Journalist, News Reporter, Editor, Broadcast Journalist",
      entryRequirements: "Mean grade C+ and minimum B in English, B in Kiswahili",
      tuitionFee: 155000,
      modeOfStudy: "Full Time",
      highlights: "Radio/TV studio, Newsroom simulation, Media attachments"
    },
    {
      name: "Bachelor of Public Relations",
      code: "BPR-01",
      level: "Degree",
      cluster: "Arts",
      minPoints: 7,
      description: "PR strategies, crisis communication, event management, and brand reputation.",
      duration: "4 years",
      careerOpportunities: "PR Officer, Communications Manager, Brand Strategist",
      entryRequirements: "Mean grade C+ and minimum B in English, B in Business Studies",
      tuitionFee: 155000,
      modeOfStudy: "Full Time",
      highlights: "PR campaigns, Agency visits, Industry mentors"
    },
    {
      name: "Bachelor of Psychology",
      code: "BPSY-01",
      level: "Degree",
      cluster: "Social",
      minPoints: 7,
      description: "Clinical psychology, counseling, organizational psychology, and research methods.",
      duration: "4 years",
      careerOpportunities: "Psychologist, Counselor, HR Specialist, Researcher",
      entryRequirements: "Mean grade C+ and minimum B in English, C+ in Biology",
      tuitionFee: 160000,
      modeOfStudy: "Full Time",
      highlights: "Counseling lab, Internships, Research projects"
    },
    {
      name: "Bachelor of Social Work",
      code: "BSW-01",
      level: "Degree",
      cluster: "Social",
      minPoints: 6,
      description: "Community development, social policy, case management, and child welfare.",
      duration: "4 years",
      careerOpportunities: "Social Worker, Community Developer, Child Protection Officer",
      entryRequirements: "Mean grade C and minimum C+ in English, C+ in History",
      tuitionFee: 140000,
      modeOfStudy: "Full Time",
      highlights: "Field placements, Community projects, NGO partnerships"
    },
    {
      name: "Bachelor of Criminology",
      code: "BCRIM-01",
      level: "Degree",
      cluster: "Social",
      minPoints: 6,
      description: "Criminal justice, forensic psychology, crime prevention, and penology.",
      duration: "4 years",
      careerOpportunities: "Criminologist, Probation Officer, Crime Analyst",
      entryRequirements: "Mean grade C and minimum C+ in English, C+ in History",
      tuitionFee: 140000,
      modeOfStudy: "Full Time",
      highlights: "Crime scene simulation, Field visits, Research"
    },
    {
      name: "Bachelor of International Relations",
      code: "BIR-01",
      level: "Degree",
      cluster: "Social",
      minPoints: 7,
      description: "Diplomacy, international law, global politics, and foreign policy analysis.",
      duration: "4 years",
      careerOpportunities: "Diplomat, International Officer, Policy Analyst",
      entryRequirements: "Mean grade C+ and minimum B in English, B in History",
      tuitionFee: 150000,
      modeOfStudy: "Full Time",
      highlights: "Model UN, Embassy visits, Research papers"
    },
    {
      name: "Bachelor of Theology",
      code: "BTH-01",
      level: "Degree",
      cluster: "Arts",
      minPoints: 6,
      description: "Biblical studies, theology, pastoral ministry, and church leadership.",
      duration: "4 years",
      careerOpportunities: "Pastor, Minister, Theology Teacher, Church Administrator",
      entryRequirements: "Mean grade C and minimum C+ in English, C+ in CRE",
      tuitionFee: 135000,
      modeOfStudy: "Full Time",
      highlights: "Ministry practice, Church partnerships, Chaplaincy"
    },

    // ===== DIPLOMA PROGRAMMES (20) =====
    {
      name: "Diploma in Information Technology",
      code: "DIT-01",
      level: "Diploma",
      cluster: "STEM",
      minPoints: 5,
      description: "Computer applications, programming basics, networking fundamentals, and web design.",
      duration: "2 years",
      careerOpportunities: "IT Support, Web Developer, Network Technician, Computer Operator",
      entryRequirements: "Mean grade C- and minimum C- in Mathematics, D+ in English",
      tuitionFee: 90000,
      modeOfStudy: "Full Time/Part Time",
      highlights: "Hands-on training, Industry certifications, Internships"
    },
    {
      name: "Diploma in Business Management",
      code: "DBM-01",
      level: "Diploma",
      cluster: "Business",
      minPoints: 5,
      description: "Management principles, business communication, entrepreneurship, and office administration.",
      duration: "2 years",
      careerOpportunities: "Business Administrator, Office Manager, Entrepreneur",
      entryRequirements: "Mean grade C- and minimum D+ in Mathematics, D+ in English",
      tuitionFee: 75000,
      modeOfStudy: "Full Time/Part Time",
      highlights: "Business plan competition, Industry visits, KASNEB pathway"
    },
    {
      name: "Diploma in Accounting",
      code: "DACC-01",
      level: "Diploma",
      cluster: "Business",
      minPoints: 5,
      description: "Financial accounting, bookkeeping, taxation, and accounting software.",
      duration: "2 years",
      careerOpportunities: "Accounts Assistant, Bookkeeper, Tax Assistant",
      entryRequirements: "Mean grade C- and minimum D+ in Mathematics, D+ in English",
      tuitionFee: 80000,
      modeOfStudy: "Full Time/Part Time",
      highlights: "QuickBooks training, KASNEB exemption, Internships"
    },
    {
      name: "Diploma in Human Resource Management",
      code: "DHRM-01",
      level: "Diploma",
      cluster: "Business",
      minPoints: 5,
      description: "HR basics, recruitment, employee relations, and labor laws.",
      duration: "2 years",
      careerOpportunities: "HR Assistant, Recruitment Assistant, HR Clerk",
      entryRequirements: "Mean grade C- and minimum D+ in English, D+ in Business Studies",
      tuitionFee: 75000,
      modeOfStudy: "Full Time/Part Time",
      highlights: "IHRM pathway, HR simulations, Industry visits"
    },
    {
      name: "Diploma in Sales and Marketing",
      code: "DSM-01",
      level: "Diploma",
      cluster: "Business",
      minPoints: 5,
      description: "Marketing principles, sales techniques, customer service, and digital marketing.",
      duration: "2 years",
      careerOpportunities: "Sales Representative, Marketing Assistant, Brand Promoter",
      entryRequirements: "Mean grade C- and minimum D+ in English, D+ in Business Studies",
      tuitionFee: 70000,
      modeOfStudy: "Full Time/Part Time",
      highlights: "Sales competitions, Agency visits, Practical projects"
    },
    {
      name: "Diploma in Electrical Engineering",
      code: "DEE-01",
      level: "Diploma",
      cluster: "STEM",
      minPoints: 5,
      description: "Electrical installations, wiring, motor control, and basic electronics.",
      duration: "3 years",
      careerOpportunities: "Electrical Technician, Installation Supervisor, Maintenance Technician",
      entryRequirements: "Mean grade C- and minimum C- in Mathematics, C- in Physics",
      tuitionFee: 95000,
      modeOfStudy: "Full Time",
      highlights: "Workshop practice, Industrial attachments, EPRA pathway"
    },
    {
      name: "Diploma in Mechanical Engineering",
      code: "DME-01",
      level: "Diploma",
      cluster: "STEM",
      minPoints: 5,
      description: "Mechanical drafting, workshop technology, thermodynamics, and machine tools.",
      duration: "3 years",
      careerOpportunities: "Mechanical Technician, Maintenance Technician, Plant Operator",
      entryRequirements: "Mean grade C- and minimum C- in Mathematics, C- in Physics",
      tuitionFee: 95000,
      modeOfStudy: "Full Time",
      highlights: "Workshop practice, CAD training, Industrial attachments"
    },
    {
      name: "Diploma in Civil Engineering",
      code: "DCE-01",
      level: "Diploma",
      cluster: "STEM",
      minPoints: 5,
      description: "Building construction, surveying, materials testing, and structural drafting.",
      duration: "3 years",
      careerOpportunities: "Civil Engineering Technician, Site Supervisor, Building Inspector",
      entryRequirements: "Mean grade C- and minimum C- in Mathematics, C- in Physics",
      tuitionFee: 95000,
      modeOfStudy: "Full Time",
      highlights: "Site visits, Surveying practice, Materials lab"
    },
    {
      name: "Diploma in Building Technology",
      code: "DBT-01",
      level: "Diploma",
      cluster: "STEM",
      minPoints: 5,
      description: "Building construction, quantity surveying, building codes, and project supervision.",
      duration: "3 years",
      careerOpportunities: "Building Technician, Site Supervisor, Construction Foreman",
      entryRequirements: "Mean grade C- and minimum C- in Mathematics, C- in Physics",
      tuitionFee: 90000,
      modeOfStudy: "Full Time",
      highlights: "Practical projects, Site visits, NCA accreditation"
    },
    {
      name: "Diploma in Nursing",
      code: "DN-01",
      level: "Diploma",
      cluster: "Health",
      minPoints: 6,
      description: "Patient care, medical-surgical nursing, community health, and midwifery.",
      duration: "3 years",
      careerOpportunities: "Enrolled Nurse, Community Health Nurse, Clinic Nurse",
      entryRequirements: "Mean grade C and minimum C in Biology, C in English, C in Chemistry",
      tuitionFee: 120000,
      modeOfStudy: "Full Time",
      highlights: "Clinical rotations, Simulation lab, Nursing council exams"
    },
    {
      name: "Diploma in Pharmacy",
      code: "DPHARM-01",
      level: "Diploma",
      cluster: "Health",
      minPoints: 6,
      description: "Pharmacy practice, pharmaceutical calculations, drug dispensing, and pharmacology.",
      duration: "3 years",
      careerOpportunities: "Pharmacy Technician, Pharmaceutical Assistant, Dispenser",
      entryRequirements: "Mean grade C and minimum C in Biology, C in Chemistry, C in Mathematics",
      tuitionFee: 125000,
      modeOfStudy: "Full Time",
      highlights: "Pharmacy lab, Hospital rotations, Pharmacy council exams"
    },
    {
      name: "Diploma in Nutrition",
      code: "DNUT-01",
      level: "Diploma",
      cluster: "Health",
      minPoints: 5,
      description: "Basic nutrition, food science, community nutrition, and diet therapy.",
      duration: "2 years",
      careerOpportunities: "Nutrition Assistant, Community Nutritionist, Food Service Supervisor",
      entryRequirements: "Mean grade C- and minimum C in Biology, C in Chemistry",
      tuitionFee: 85000,
      modeOfStudy: "Full Time",
      highlights: "Nutrition clinics, Food labs, Community outreach"
    },
    {
      name: "Diploma in Journalism",
      code: "DJOUR-01",
      level: "Diploma",
      cluster: "Arts",
      minPoints: 5,
      description: "News writing, reporting, broadcasting, and media production.",
      duration: "2 years",
      careerOpportunities: "Journalist, News Reporter, Radio Presenter",
      entryRequirements: "Mean grade C- and minimum C in English, C in Kiswahili",
      tuitionFee: 80000,
      modeOfStudy: "Full Time",
      highlights: "Radio studio, Newsroom practice, Media attachments"
    },
    {
      name: "Diploma in Public Relations",
      code: "DPR-01",
      level: "Diploma",
      cluster: "Arts",
      minPoints: 5,
      description: "PR basics, event management, corporate communication, and media relations.",
      duration: "2 years",
      careerOpportunities: "PR Assistant, Events Coordinator, Communications Assistant",
      entryRequirements: "Mean grade C- and minimum C in English, C in Business Studies",
      tuitionFee: 75000,
      modeOfStudy: "Full Time",
      highlights: "PR events, Agency visits, Industry projects"
    },
    {
      name: "Diploma in Hospitality Management",
      code: "DHM-01",
      level: "Diploma",
      cluster: "Arts",
      minPoints: 4,
      description: "Food production, food and beverage service, housekeeping, and front office operations.",
      duration: "2 years",
      careerOpportunities: "Hotel Supervisor, Restaurant Supervisor, Catering Assistant",
      entryRequirements: "Mean grade D+ and minimum D in English, D in Business Studies",
      tuitionFee: 70000,
      modeOfStudy: "Full Time",
      highlights: "Training restaurant, Kitchen practice, Industry placements"
    },
    {
      name: "Diploma in Tourism Management",
      code: "DTM-01",
      level: "Diploma",
      cluster: "Arts",
      minPoints: 4,
      description: "Tour operations, travel agency management, tour guiding, and tourism marketing.",
      duration: "2 years",
      careerOpportunities: "Tour Guide, Travel Consultant, Tour Operator Assistant",
      entryRequirements: "Mean grade D+ and minimum D in English, D in Geography",
      tuitionFee: 70000,
      modeOfStudy: "Full Time",
      highlights: "Tour guiding practice, Field trips, Industry attachments"
    },
    {
      name: "Diploma in Social Work",
      code: "DSW-01",
      level: "Diploma",
      cluster: "Social",
      minPoints: 4,
      description: "Community development, casework, counseling, and social welfare administration.",
      duration: "2 years",
      careerOpportunities: "Social Work Assistant, Community Development Assistant",
      entryRequirements: "Mean grade D+ and minimum D+ in English, D+ in History",
      tuitionFee: 65000,
      modeOfStudy: "Full Time",
      highlights: "Field placements, Community projects, NGO internships"
    },
    {
      name: "Diploma in Criminology",
      code: "DCRIM-01",
      level: "Diploma",
      cluster: "Social",
      minPoints: 4,
      description: "Criminal justice, crime prevention, forensic science basics, and corrections.",
      duration: "2 years",
      careerOpportunities: "Crime Prevention Officer, Prison Officer, Security Supervisor",
      entryRequirements: "Mean grade D+ and minimum D+ in English, D+ in History",
      tuitionFee: 65000,
      modeOfStudy: "Full Time",
      highlights: "Crime scene simulations, Field visits, Security training"
    },
    {
      name: "Diploma in Library Science",
      code: "DLIS-01",
      level: "Diploma",
      cluster: "Arts",
      minPoints: 4,
      description: "Library management, cataloging, information systems, and archival studies.",
      duration: "2 years",
      careerOpportunities: "Library Assistant, Information Officer, Records Clerk",
      entryRequirements: "Mean grade D+ and minimum D+ in English",
      tuitionFee: 60000,
      modeOfStudy: "Full Time",
      highlights: "Library practice, Digital tools, Archive management"
    },
    {
      name: "Diploma in Cooperatives Management",
      code: "DCM-01",
      level: "Diploma",
      cluster: "Business",
      minPoints: 4,
      description: "Cooperative principles, cooperative law, management, and accounting.",
      duration: "2 years",
      careerOpportunities: "Cooperative Officer, Savings & Credit Officer, Cooperative Manager",
      entryRequirements: "Mean grade D+ and minimum D in Mathematics, D in English",
      tuitionFee: 60000,
      modeOfStudy: "Full Time",
      highlights: "Cooperative visits, Sacco management, Field projects"
    },

    // ===== CERTIFICATE PROGRAMMES (15) =====
    {
      name: "Certificate in Information Technology",
      code: "CIT-01",
      level: "Certificate",
      cluster: "STEM",
      minPoints: 3,
      description: "Computer basics, Microsoft Office, internet skills, and basic computer maintenance.",
      duration: "1 year",
      careerOpportunities: "Computer Operator, Data Entry Clerk, IT Support Assistant",
      entryRequirements: "Mean grade D and minimum D in Mathematics, D in English",
      tuitionFee: 45000,
      modeOfStudy: "Full Time",
      highlights: "Hands-on computer lab, ICDL certification, Internships"
    },
    {
      name: "Certificate in Business",
      code: "CBUS-01",
      level: "Certificate",
      cluster: "Business",
      minPoints: 3,
      description: "Business basics, entrepreneurship, office practice, and business communication.",
      duration: "1 year",
      careerOpportunities: "Office Assistant, Sales Assistant, Small Business Owner",
      entryRequirements: "Mean grade D and minimum D in English, D in Business Studies",
      tuitionFee: 40000,
      modeOfStudy: "Full Time",
      highlights: "Business simulations, Entrepreneurship projects, KASNEB pathway"
    },
    {
      name: "Certificate in Accounting",
      code: "CACC-01",
      level: "Certificate",
      cluster: "Business",
      minPoints: 3,
      description: "Bookkeeping, basic accounting, cash management, and simple financial records.",
      duration: "1 year",
      careerOpportunities: "Accounts Clerk, Cashier, Bookkeeping Assistant",
      entryRequirements: "Mean grade D and minimum D in Mathematics, D in English",
      tuitionFee: 42000,
      modeOfStudy: "Full Time",
      highlights: "QuickBooks basics, Practical accounting, KASNEB pathway"
    },
    {
      name: "Certificate in Electrical Installation",
      code: "CEI-01",
      level: "Certificate",
      cluster: "STEM",
      minPoints: 3,
      description: "Basic electrical wiring, house wiring, electrical safety, and simple circuit testing.",
      duration: "1 year",
      careerOpportunities: "Electrician Assistant, Wireman, Electrical Technician Helper",
      entryRequirements: "Mean grade D and minimum D in Mathematics, D in Physics",
      tuitionFee: 50000,
      modeOfStudy: "Full Time",
      highlights: "Workshop practice, Electrical wiring projects, NITA accreditation"
    },
    {
      name: "Certificate in Plumbing",
      code: "CPLUMB-01",
      level: "Certificate",
      cluster: "STEM",
      minPoints: 3,
      description: "Pipe fitting, plumbing installations, water systems, and sanitary ware installation.",
      duration: "1 year",
      careerOpportunities: "Plumber Assistant, Plumbing Technician, Pipe Fitter",
      entryRequirements: "Mean grade D and minimum D in Mathematics, D in Physics",
      tuitionFee: 45000,
      modeOfStudy: "Full Time",
      highlights: "Practical installations, Site practice, NITA accreditation"
    },
    {
      name: "Certificate in Masonry",
      code: "CMASON-01",
      level: "Certificate",
      cluster: "STEM",
      minPoints: 3,
      description: "Block laying, plastering, concreting, and basic building construction.",
      duration: "1 year",
      careerOpportunities: "Mason, Construction Worker, Building Assistant",
      entryRequirements: "Mean grade D and minimum D in Mathematics, D in Physics",
      tuitionFee: 40000,
      modeOfStudy: "Full Time",
      highlights: "Practical projects, Site practice, NITA accreditation"
    },
    {
      name: "Certificate in Carpentry",
      code: "CCARP-01",
      level: "Certificate",
      cluster: "STEM",
      minPoints: 3,
      description: "Woodwork, furniture making, joinery, and basic carpentry skills.",
      duration: "1 year",
      careerOpportunities: "Carpenter, Furniture Maker, Joinery Assistant",
      entryRequirements: "Mean grade D and minimum D in Mathematics, D in Physics",
      tuitionFee: 40000,
      modeOfStudy: "Full Time",
      highlights: "Workshop practice, Furniture projects, NITA accreditation"
    },
    {
      name: "Certificate in Fashion Design",
      code: "CFD-01",
      level: "Certificate",
      cluster: "Arts",
      minPoints: 3,
      description: "Pattern making, garment construction, sewing techniques, and fashion illustration.",
      duration: "1 year",
      careerOpportunities: "Fashion Assistant, Tailor, Seamstress",
      entryRequirements: "Mean grade D and minimum D in English, D in Art & Design",
      tuitionFee: 45000,
      modeOfStudy: "Full Time",
      highlights: "Sewing machines, Fashion shows, Design projects"
    },
    {
      name: "Certificate in Hairdressing",
      code: "CHD-01",
      level: "Certificate",
      cluster: "Arts",
      minPoints: 3,
      description: "Hair cutting, styling, braiding, and salon management basics.",
      duration: "1 year",
      careerOpportunities: "Hair Stylist, Salon Assistant, Beautician",
      entryRequirements: "Mean grade D",
      tuitionFee: 42000,
      modeOfStudy: "Full Time",
      highlights: "Salon practice, Hair shows, NITA accreditation"
    },
    {
      name: "Certificate in Catering",
      code: "CCATER-01",
      level: "Certificate",
      cluster: "Arts",
      minPoints: 3,
      description: "Food production, food service, kitchen hygiene, and basic catering.",
      duration: "1 year",
      careerOpportunities: "Catering Assistant, Kitchen Helper, Food Service Attendant",
      entryRequirements: "Mean grade D and minimum D in English",
      tuitionFee: 40000,
      modeOfStudy: "Full Time",
      highlights: "Kitchen practice, Food service, Hygiene certification"
    },
    {
      name: "Certificate in ECDE",
      code: "CECDE-01",
      level: "Certificate",
      cluster: "Arts",
      minPoints: 3,
      description: "Early childhood development, play-based learning, child psychology, and daycare management.",
      duration: "1 year",
      careerOpportunities: "ECDE Teacher, Daycare Assistant, Preschool Teacher",
      entryRequirements: "Mean grade D and minimum D in English",
      tuitionFee: 38000,
      modeOfStudy: "Full Time",
      highlights: "Teaching practice, Child development projects, Kindergarten visits"
    },
    {
      name: "Certificate in Community Health",
      code: "CCH-01",
      level: "Certificate",
      cluster: "Health",
      minPoints: 3,
      description: "Community health, first aid, disease prevention, and health promotion.",
      duration: "1 year",
      careerOpportunities: "Community Health Worker, First Aid Attendant, Health Assistant",
      entryRequirements: "Mean grade D and minimum D in Biology, D in English",
      tuitionFee: 42000,
      modeOfStudy: "Full Time",
      highlights: "Community outreach, First aid certification, Health campaigns"
    },
    {
      name: "Certificate in Counseling",
      code: "CCOUN-01",
      level: "Certificate",
      cluster: "Social",
      minPoints: 3,
      description: "Basic counseling skills, communication, listening, and crisis intervention.",
      duration: "1 year",
      careerOpportunities: "Peer Counselor, Helpline Assistant, Counseling Assistant",
      entryRequirements: "Mean grade D and minimum D in English",
      tuitionFee: 38000,
      modeOfStudy: "Full Time",
      highlights: "Counseling practice, Role play, Crisis center visits"
    },
    {
      name: "Certificate in Security Management",
      code: "CSM-01",
      level: "Certificate",
      cluster: "Social",
      minPoints: 3,
      description: "Security procedures, patrol techniques, access control, and basic investigation.",
      duration: "1 year",
      careerOpportunities: "Security Guard, Security Supervisor, Loss Prevention Assistant",
      entryRequirements: "Mean grade D",
      tuitionFee: 35000,
      modeOfStudy: "Full Time",
      highlights: "Security drills, Physical training, Private security pathway"
    },
    {
      name: "Certificate in ICT (Artisan)",
      code: "CICTART-01",
      level: "Certificate",
      cluster: "STEM",
      minPoints: 2,
      description: "Basic computer operations, typing, internet, and computer maintenance basics.",
      duration: "6 months",
      careerOpportunities: "Computer Operator, Data Entry Clerk, Office Assistant",
      entryRequirements: "Mean grade D- and minimum D- in English",
      tuitionFee: 25000,
      modeOfStudy: "Full Time",
      highlights: "Hands-on training, Basic IT skills, Job placement support"
    },
    {
      name: "Certificate in Food and Beverage (Artisan)",
      code: "CFBART-01",
      level: "Certificate",
      cluster: "Arts",
      minPoints: 2,
      description: "Basic food preparation, food service, and beverage handling.",
      duration: "6 months",
      careerOpportunities: "Kitchen Assistant, Waiter, Steward",
      entryRequirements: "Mean grade D-",
      tuitionFee: 22000,
      modeOfStudy: "Full Time",
      highlights: "Kitchen practice, Service training, Hotel attachments"
    },

    // ===== SHORT COURSES (5) =====
    {
      name: "Computer Packages",
      code: "CP-01",
      level: "Short Course",
      cluster: "STEM",
      minPoints: 1,
      description: "Microsoft Office suite, internet skills, and basic computer operations.",
      duration: "3 months",
      careerOpportunities: "Computer Operator, Data Entry Clerk",
      entryRequirements: "Open to all",
      tuitionFee: 15000,
      modeOfStudy: "Part Time",
      highlights: "ICDL certification, Flexible schedule, Practical training"
    },
    {
      name: "Digital Marketing",
      code: "CDM-01",
      level: "Short Course",
      cluster: "Business",
      minPoints: 1,
      description: "Social media marketing, SEO, content creation, and online advertising.",
      duration: "3 months",
      careerOpportunities: "Digital Marketer, Social Media Manager",
      entryRequirements: "Open to all",
      tuitionFee: 20000,
      modeOfStudy: "Part Time",
      highlights: "Google certification, Practical projects, Agency visits"
    },
    {
      name: "Graphic Design",
      code: "CGD-01",
      level: "Short Course",
      cluster: "Arts",
      minPoints: 1,
      description: "Adobe Photoshop, Illustrator, InDesign, and design principles.",
      duration: "3 months",
      careerOpportunities: "Graphic Designer, Desktop Publisher",
      entryRequirements: "Open to all",
      tuitionFee: 22000,
      modeOfStudy: "Part Time",
      highlights: "Adobe software, Portfolio building, Design projects"
    },
    {
      name: "QuickBooks Accounting",
      code: "CQB-01",
      level: "Short Course",
      cluster: "Business",
      minPoints: 1,
      description: "QuickBooks software, financial records, invoicing, and reporting.",
      duration: "2 months",
      careerOpportunities: "Accounts Assistant, Bookkeeper",
      entryRequirements: "Open to all",
      tuitionFee: 18000,
      modeOfStudy: "Part Time",
      highlights: "QuickBooks certification, Practical training, Job placement"
    },
    {
      name: "Spoken English",
      code: "CENG-01",
      level: "Short Course",
      cluster: "Arts",
      minPoints: 1,
      description: "English communication, pronunciation, conversation skills, and business English.",
      duration: "2 months",
      careerOpportunities: "Improved communication for any field",
      entryRequirements: "Open to all",
      tuitionFee: 12000,
      modeOfStudy: "Part Time",
      highlights: "Conversation practice, Confidence building, Certification"
    }
  ];

  // Insert programmes with all new fields
  await db.insert(ProgrammesTable).values(
    programmes.map((p, i) => ({
      programmeName: p.name,
      programmeCode: p.code,
      programmeLevel: p.level,
      minimumMeanPoints: p.minPoints,
      clusterType: p.cluster,
      isActive: true,
      createdAt: new Date(),
      description: p.description,
      duration: p.duration,
      careerOpportunities: p.careerOpportunities,
      entryRequirements: p.entryRequirements,
      tuitionFee: p.tuitionFee,
      modeOfStudy: p.modeOfStudy,
      highlights: p.highlights
    }))
  );

  // ===========================
  // 4️⃣ PROGRAMME SUBJECT REQUIREMENTS
  // ===========================
  console.log("📋 Seeding programme subject requirements...");
  
  // Get all subjects with their IDs
  const subjectRecords = await db.select().from(SubjectsTable);
  const subjectMap = new Map(subjectRecords.map(s => [s.subjectName, s.subjectID]));

  const programmeRequirements: {
    programmeID: number;
    subjectID: number;
    minimumPoints: number;
    isMandatory: boolean;
  }[] = [];

  // Define specific requirements for different programme types
  for (let i = 1; i <= programmes.length; i++) {
    const programme = programmes[i-1];
    let requirements: { subject: string; minPoints: number }[] = [];

    // Set requirements based on programme cluster and level
    if (programme.cluster === "STEM") {
      if (programme.level === "Degree") {
        requirements = [
          { subject: "Mathematics", minPoints: 7 },
          { subject: "English", minPoints: 6 },
          { subject: "Physics", minPoints: 6 },
          { subject: "Chemistry", minPoints: 6 }
        ];
      } else if (programme.level === "Diploma") {
        requirements = [
          { subject: "Mathematics", minPoints: 5 },
          { subject: "English", minPoints: 5 },
          { subject: "Physics", minPoints: 5 }
        ];
      } else {
        requirements = [
          { subject: "Mathematics", minPoints: 3 },
          { subject: "English", minPoints: 3 }
        ];
      }
    } else if (programme.cluster === "Business") {
      if (programme.level === "Degree") {
        requirements = [
          { subject: "Mathematics", minPoints: 6 },
          { subject: "English", minPoints: 6 },
          { subject: "Business Studies", minPoints: 6 }
        ];
      } else if (programme.level === "Diploma") {
        requirements = [
          { subject: "Mathematics", minPoints: 4 },
          { subject: "English", minPoints: 4 },
          { subject: "Business Studies", minPoints: 4 }
        ];
      } else {
        requirements = [
          { subject: "Mathematics", minPoints: 2 },
          { subject: "English", minPoints: 2 }
        ];
      }
    } else if (programme.cluster === "Health") {
      if (programme.level === "Degree") {
        requirements = [
          { subject: "Biology", minPoints: 7 },
          { subject: "Chemistry", minPoints: 7 },
          { subject: "English", minPoints: 6 },
          { subject: "Mathematics", minPoints: 5 }
        ];
      } else if (programme.level === "Diploma") {
        requirements = [
          { subject: "Biology", minPoints: 6 },
          { subject: "Chemistry", minPoints: 5 },
          { subject: "English", minPoints: 5 }
        ];
      } else {
        requirements = [
          { subject: "Biology", minPoints: 3 },
          { subject: "English", minPoints: 3 }
        ];
      }
    } else if (programme.cluster === "Arts") {
      if (programme.level === "Degree") {
        requirements = [
          { subject: "English", minPoints: 7 },
          { subject: "Kiswahili", minPoints: 6 },
          { subject: "History", minPoints: 5 }
        ];
      } else if (programme.level === "Diploma") {
        requirements = [
          { subject: "English", minPoints: 5 },
          { subject: "Kiswahili", minPoints: 4 }
        ];
      } else {
        requirements = [
          { subject: "English", minPoints: 3 }
        ];
      }
    } else {
      // Default requirements
      requirements = [
        { subject: "English", minPoints: 4 },
        { subject: "Mathematics", minPoints: 3 }
      ];
    }

    // Add requirements to the list
    requirements.forEach(req => {
      const subjectID = subjectMap.get(req.subject);
      if (subjectID) {
        programmeRequirements.push({
          programmeID: i,
          subjectID,
          minimumPoints: req.minPoints,
          isMandatory: true
        });
      }
    });
  }

  await db.insert(ProgrammeSubjectRequirementsTable).values(programmeRequirements);

  // ===========================
  // 5️⃣ STUDENT SUBMISSIONS & RELATED DATA
  // ===========================
  console.log("👨‍🎓 Seeding student submissions, grades, and recommendations...");
  
  // Create 20 sample student submissions
  const sampleSubmissions = [];
  for (let i = 0; i < 20; i++) {
    // Generate random mean points between 1 and 12
    const meanPoints = Math.floor(Math.random() * 11) + 1; // 1-12
    sampleSubmissions.push({
      meanPoints,
      submittedAt: new Date()
    });
  }

  await db.insert(StudentSubmissionsTable).values(sampleSubmissions);
  
  // Get all submissions with their IDs
  const allSubmissions = await db.select().from(StudentSubmissionsTable);
  
  // ===========================
  // 6️⃣ STUDENT SUBJECT GRADES
  // ===========================
  console.log("📝 Seeding student subject grades...");
  const studentGrades = [];
  
  for (const submission of allSubmissions) {
    // Each student takes 8 subjects
    const numSubjects = 8;
    const chosenSubjects: number[] = [];
    
    for (let j = 0; j < numSubjects; j++) {
      let subjectID;
      do {
        subjectID = Math.floor(Math.random() * subjects.length) + 1; // subjectID based on count
      } while (chosenSubjects.includes(subjectID));
      chosenSubjects.push(subjectID);
      
      // Generate random grade points between 1-12
      const gradePoints = Math.floor(Math.random() * 11) + 1; // 1-12
      
      studentGrades.push({
        submissionID: submission.submissionID,
        subjectID,
        gradePoints
      });
    }
  }
  
  await db.insert(StudentSubjectGradesTable).values(studentGrades);
  
  // ===========================
  // 7️⃣ RECOMMENDATIONS
  // ===========================
  console.log("🏆 Seeding recommendations...");
  
  // Get all programmes for reference
  const allProgrammes = await db.select().from(ProgrammesTable);
  const recommendations = [];
  
  for (const submission of allSubmissions) {
    // Get this student's subject grades
    const studentGradeEntries = studentGrades.filter(
      sg => sg.submissionID === submission.submissionID
    );
    
    // Calculate if student qualifies for each programme and generate match score
    for (const programme of allProgrammes) {
      // Get requirements for this programme
      const requirements = programmeRequirements.filter(
        req => req.programmeID === programme.programmeID
      );
      
      // Check if student meets mean points requirement
      const meetsMeanPoints = submission.meanPoints >= programme.minimumMeanPoints;
      
      // Check subject requirements
      let qualified = meetsMeanPoints;
      let matchedSubjects = 0;
      let totalRequiredSubjects = requirements.length;
      
      if (qualified && requirements.length > 0) {
        for (const req of requirements) {
          const studentGrade = studentGradeEntries.find(
            sg => sg.subjectID === req.subjectID
          );
          
          if (!studentGrade || studentGrade.gradePoints < req.minimumPoints) {
            qualified = false;
            // Don't break, continue to count matched subjects for partial score
          } else {
            matchedSubjects++;
          }
        }
      }
      
      // Calculate match score
      let matchScore = 0;
      
      if (totalRequiredSubjects > 0) {
        // Base score from mean points (40% weight)
        const meanScore = (submission.meanPoints / 12) * 40;
        
        // Subject requirements score (60% weight)
        const subjectScore = (matchedSubjects / totalRequiredSubjects) * 60;
        
        matchScore = meanScore + subjectScore;
        
        // Add some randomness to make it interesting
        matchScore = Math.min(100, Math.max(0, matchScore + (Math.random() * 10 - 5)));
      } else {
        // If no specific requirements, base on mean points only
        matchScore = (submission.meanPoints / 12) * 100;
      }
      
      // Only create recommendation if match score is above 15%
      if (matchScore > 15) {
        recommendations.push({
          submissionID: submission.submissionID,
          programmeID: programme.programmeID,
          matchScore: matchScore.toFixed(2).toString(),
          qualified
        });
      }
    }
  }
  
  // Limit recommendations to a reasonable number (max 300)
  const limitedRecommendations = recommendations.slice(0, 300);
  await db.insert(RecommendationsTable).values(limitedRecommendations);

  // ===========================
  // SUMMARY
  // ===========================
  console.log("\n✅ Seeding completed successfully!");
  console.log("==========================================");
  console.log("📊 SEEDING SUMMARY:");
  console.log(`   ✅ KCSE Grades: 12 records`);
  console.log(`   ✅ Subjects: ${subjects.length} records`);
  console.log(`   ✅ Programmes: ${programmes.length} records`);
  console.log(`   ✅ Programme Requirements: ${programmeRequirements.length} records`);
  console.log(`   ✅ Student Submissions: ${allSubmissions.length} records`);
  console.log(`   ✅ Student Subject Grades: ${studentGrades.length} records`);
  console.log(`   ✅ Recommendations: ${limitedRecommendations.length} records`);
  console.log("==========================================");
  console.log("🎉 Database seeded successfully with 70+ programmes!");
  
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seeding failed:", error);
  process.exit(1);
});