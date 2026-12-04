export interface PathwayItem {
  id: string;
  code: string;
  name: string;
  category: 'Intermediate (10+2)' | 'Diploma' | 'ITI & Vocational';
  duration: string;
  boardOrAuthority: string;
  eligibility: string;
  admissionMode: string;
  coreSubjects: string[];
  furtherStudy: string[];
  idealFor: string;
  officialSourceLabel: string;
  officialSourceUrl: string;
  telanganaNote: string;
}

export interface CareerItem {
  id: string;
  title: string;
  domain:
    | 'Engineering & Technology'
    | 'Medicine & Allied Health'
    | 'Commerce & Finance'
    | 'Law & Public Policy'
    | 'Design & Creative Arts'
    | 'Government & Civil Services'
    | 'Agriculture & Life Sciences'
    | 'Skilled Trades & Industry';
  post10thRoute: string;
  qualifications: string[];
  entranceExams: { name: string; conductingBody: string; officialUrl: string }[];
  coreSkills: string[];
  careerOpportunities: string[];
  telanganaContext: string;
  overview: string;
}

export interface CollegeItem {
  id: string;
  name: string;
  state: string;
  district: string;
  institutionType: 'Government' | 'Autonomous / Central' | 'University Constituent' | 'Private Aided / University';
  level: 'Post-10th (Intermediate / Diploma / ITI)' | 'Undergraduate / Degree';
  courses: string[];
  streamTags: string[];
  eligibility: string;
  admissionExam: string;
  feeNote: string;
  officialWebsite: string;
  verifiedSource: string;
}

export interface ScholarshipItem {
  id: string;
  name: string;
  provider: string;
  providerType: 'Government (Telangana)' | 'Government (National)' | 'Private / Foundation';
  targetLevel: string;
  eligibilitySummary: string[];
  benefitNote: string;
  applicationCycle: string;
  officialUrl: string;
  verifiedSource: string;
}

export const VERIFIED_PATHWAYS: PathwayItem[] = [
  {
    id: 'mpc',
    code: 'MPC',
    name: 'Intermediate — Mathematics, Physics & Chemistry',
    category: 'Intermediate (10+2)',
    duration: '2 Years',
    boardOrAuthority: 'TSBIE (Telangana) / CBSE / ICSE',
    eligibility: 'Pass in Class 10 (SSC / CBSE / ICSE or equivalent).',
    admissionMode: 'Merit-based admission in Junior Colleges (TSBIE DOST / college admissions) or CBSE/ICSE Class 11.',
    coreSubjects: ['Mathematics (Paper A & B in TSBIE)', 'Physics', 'Chemistry', 'English & Second Language'],
    furtherStudy: [
      'B.Tech / B.E. (via TG EAPCET, JEE Main, JEE Advanced)',
      'B.Arch (via NATA / JEE Main Paper 2)',
      'B.Sc Mathematics, Physics, Computer Science or Data Science',
      'NDA (National Defence Academy via UPSC)',
      'Integrated M.Sc / Research (IISER Aptitude Test, NEST)',
    ],
    idealFor: 'Students who enjoy algebra, calculus, logical problem-solving, physical sciences, and technology.',
    officialSourceLabel: 'TSBIE Official Portal',
    officialSourceUrl: 'https://tsbie.cgg.gov.in/',
    telanganaNote:
      'In Telangana, Intermediate MPC follows the TSBIE two-year syllabus (1st Year & 2nd Year IPE), which aligns closely with TG EAPCET (Engineering) preparation.',
  },
  {
    id: 'bipc',
    code: 'BiPC',
    name: 'Intermediate — Biology, Physics & Chemistry',
    category: 'Intermediate (10+2)',
    duration: '2 Years',
    boardOrAuthority: 'TSBIE (Telangana) / CBSE / ICSE',
    eligibility: 'Pass in Class 10 (SSC / CBSE / ICSE or equivalent).',
    admissionMode: 'Class 10 merit admission into Junior Colleges or Senior Secondary Schools.',
    coreSubjects: ['Botany', 'Zoology', 'Physics', 'Chemistry', 'English & Second Language'],
    furtherStudy: [
      'MBBS, BDS, AYUSH (via NEET-UG)',
      'B.Sc (Hons) Agriculture, Horticulture, Veterinary (via TG EAPCET Agriculture & Pharmacy stream)',
      'B.Pharmacy & Pharm.D (via TG EAPCET)',
      'B.Sc Nursing, Physiotherapy (BPT), Allied Health Sciences',
      'Biotechnology, Microbiology & Life Sciences Research',
    ],
    idealFor: 'Students curious about human anatomy, living organisms, healthcare, agriculture, and life sciences.',
    officialSourceLabel: 'TSBIE & NTA NEET Information',
    officialSourceUrl: 'https://tsbie.cgg.gov.in/',
    telanganaNote:
      'Telangana BiPC students appear for NEET-UG for MBBS/BDS seats through KNRUHS Warangal counselling, and TG EAPCET (AM stream) for Pharmacy and PJTSAU Agriculture courses.',
  },
  {
    id: 'mec',
    code: 'MEC',
    name: 'Intermediate — Mathematics, Economics & Commerce',
    category: 'Intermediate (10+2)',
    duration: '2 Years',
    boardOrAuthority: 'TSBIE (Telangana) / CBSE (Commerce with Maths)',
    eligibility: 'Pass in Class 10 (SSC / CBSE / ICSE or equivalent).',
    admissionMode: 'Class 10 merit-based admission in Government, Aided, or Private Junior Colleges.',
    coreSubjects: ['Mathematics', 'Economics', 'Commerce & Accountancy', 'English & Second Language'],
    furtherStudy: [
      'Chartered Accountancy (CA Foundation via ICAI)',
      'B.Com (Hons / Computers / Finance) via DOST Telangana or CUET-UG',
      'BBA / Integrated MBA (IPMAT / CUET-UG)',
      'B.Sc Actuarial Science, Economics (Hons), or Quantitative Finance',
      'Company Secretary (CS) & Cost Management Accounting (CMA)',
    ],
    idealFor: 'Students interested in business, banking, finance, accounting, and quantitative economics.',
    officialSourceLabel: 'TSBIE & DOST Telangana',
    officialSourceUrl: 'https://dost.cgg.gov.in/',
    telanganaNote:
      'Having Mathematics alongside Commerce keeps doors open for Economics (Hons), Actuarial Science, and Data Analytics degrees after Class 12.',
  },
  {
    id: 'cec',
    code: 'CEC',
    name: 'Intermediate — Civics, Economics & Commerce',
    category: 'Intermediate (10+2)',
    duration: '2 Years',
    boardOrAuthority: 'TSBIE (Telangana) / CBSE (Commerce without Maths)',
    eligibility: 'Pass in Class 10 (SSC / CBSE / ICSE or equivalent).',
    admissionMode: 'Direct Class 10 merit admission into Junior Colleges.',
    coreSubjects: ['Civics (Political Science)', 'Economics', 'Commerce & Accountancy', 'English & Second Language'],
    furtherStudy: [
      'B.Com (General / Computers / Taxation)',
      'Integrated 5-Year Law — BA LL.B / BBA LL.B (via CLAT / TS LAWCET)',
      'CA Foundation, CS Executive Entrance Test (CSEET), CMA Foundation',
      'BBA & Hotel Management (NCHMCT JEE)',
    ],
    idealFor: 'Students who want a strong commerce, law, and business foundation without advanced higher-secondary calculus.',
    officialSourceLabel: 'TSBIE Official Portal',
    officialSourceUrl: 'https://tsbie.cgg.gov.in/',
    telanganaNote:
      'CEC is widely available across Telangana Government Junior Colleges and Residential Junior Colleges, feeding directly into DOST degree admissions.',
  },
  {
    id: 'hec',
    code: 'HEC',
    name: 'Intermediate — History, Economics & Civics',
    category: 'Intermediate (10+2)',
    duration: '2 Years',
    boardOrAuthority: 'TSBIE (Telangana) / CBSE (Humanities)',
    eligibility: 'Pass in Class 10 (SSC / CBSE / ICSE or equivalent).',
    admissionMode: 'Class 10 merit admission in Junior Colleges and Humanities schools.',
    coreSubjects: ['History', 'Economics', 'Civics (Political Science)', 'English & Second Language'],
    furtherStudy: [
      'BA (Political Science, History, Economics, Psychology, Journalism)',
      '5-Year Integrated Law (BA LL.B via CLAT / AILET / TS LAWCET)',
      'Social Work, Public Policy & Civil Services Preparation (UPSC / TGPSC)',
      'B.Des / Mass Communication & Media Studies',
    ],
    idealFor: 'Students drawn to society, governance, law, writing, teaching, public administration, and humanities.',
    officialSourceLabel: 'TSBIE Official Portal',
    officialSourceUrl: 'https://tsbie.cgg.gov.in/',
    telanganaNote:
      'HEC builds strong conceptual grounding in Indian polity, history, and economics, useful for law entrances and TGPSC/UPSC foundations.',
  },
  {
    id: 'polytechnic',
    code: 'POLYTECHNIC',
    name: 'Diploma in Engineering & Non-Engineering Technology',
    category: 'Diploma',
    duration: '3 Years (6 Semesters)',
    boardOrAuthority: 'SBTET Telangana (State Board of Technical Education & Training)',
    eligibility: 'Pass in SSC (Class 10) examination conducted by BSE Telangana or equivalent with Mathematics as a subject.',
    admissionMode: 'TS POLYCET (Telangana State Polytechnic Common Entrance Test) rank-based web counselling.',
    coreSubjects: [
      'Applied Mathematics, Physics & Chemistry (Year 1)',
      'Branch Core (CSE, ECE, EEE, Mechanical, Civil, AI/ML, Mining, Chemical)',
      'Hands-on Workshop, CAD & Industrial Training',
    ],
    furtherStudy: [
      'Lateral Entry directly into 2nd Year B.Tech / B.E. (via TG ECET)',
      'Direct Junior Engineer & Technical Supervisor roles in PSUs/Industry',
      'AMIE / Apprenticeship under NATS',
    ],
    idealFor: 'Students who prefer practical lab work, early technical skills, lower college fees in Govt Polytechnics, and an alternative route to B.Tech.',
    officialSourceLabel: 'SBTET & TS POLYCET Portal',
    officialSourceUrl: 'https://polycet.sbtet.telangana.gov.in/',
    telanganaNote:
      'Telangana conducts TS POLYCET every year for admission into Government, Aided, and Private Polytechnics as well as Diploma courses in PJTSAU and PVNRTVU.',
  },
  {
    id: 'iti',
    code: 'ITI',
    name: 'Industrial Training Institute (ITI) — Craftsman Trades',
    category: 'ITI & Vocational',
    duration: '1 to 2 Years',
    boardOrAuthority: 'DGT / NCVT & Telangana Dept. of Employment and Training',
    eligibility: 'Class 10 pass (some trades accept Class 8 pass; Engineering trades such as Electrician/Fitter require Class 10 with Science & Maths).',
    admissionMode: 'Online merit counselling through Telangana ITI Admissions Portal based on Class 10 GPA/marks.',
    coreSubjects: [
      'Trade Theory & Workshop Practical (Electrician, Fitter, COPA, Mechanic Motor Vehicle, Welder, Electronics)',
      'Engineering Drawing & Workshop Calculation',
      'Employability Skills',
    ],
    furtherStudy: [
      'National Apprenticeship Certificate (NAC) via Apprenticeship India',
      'Lateral Entry into 2nd Year Polytechnic Diploma (for 2-year ITI graduates via SBTET bridge/norms)',
      'Technician roles in Indian Railways (RRB ALP/Technician), TSRTC, Singareni (SCCL), and private manufacturing',
    ],
    idealFor: 'Students seeking quick hands-on employment readiness within 1–2 years or practical industrial craftsmanship.',
    officialSourceLabel: 'Telangana ITI Portal',
    officialSourceUrl: 'https://iti.telangana.gov.in/',
    telanganaNote:
      'Government ITIs across every Telangana district provide heavily subsidized skill training under NCVT certification.',
  },
  {
    id: 'vocational',
    code: 'VOCATIONAL',
    name: 'Intermediate Vocational Courses (Job-Oriented 10+2)',
    category: 'ITI & Vocational',
    duration: '2 Years',
    boardOrAuthority: 'TSBIE (Telangana State Board of Intermediate Education)',
    eligibility: 'Pass in Class 10 (SSC or equivalent).',
    admissionMode: 'Direct admission in Government & Vocational Junior Colleges across Telangana.',
    coreSubjects: [
      'General Foundation Course & English',
      'Stream Core (e.g., Medical Lab Technician, Computer Science & Engg, Accounting & Taxation, Agriculture, Automobile)',
      'On-the-Job Training (OJT) / Apprenticeship',
    ],
    furtherStudy: [
      'Degree courses (B.Com, BA, B.Sc) via DOST; B.Tech lateral/bridge pathways where Bridge Course in Maths/Science is cleared as per TSBIE/TGCHE rules',
      'Paramedical & Hospital Lab Technician positions (for MLT)',
      'Direct entry-level technical and office roles',
    ],
    idealFor: 'Students who want Class 12 equivalency combined with practical vocational job skills.',
    officialSourceLabel: 'TSBIE Vocational Wing',
    officialSourceUrl: 'https://tsbie.cgg.gov.in/',
    telanganaNote:
      'TSBIE offers a Bridge Course alongside Vocational Intermediate so eligible students can also qualify for select higher-education entrance exams.',
  },
];

export const VERIFIED_CAREERS: CareerItem[] = [
  {
    id: 'engineering-tech',
    title: 'Engineering & Software Technology',
    domain: 'Engineering & Technology',
    post10thRoute: 'Intermediate MPC (2 yrs) OR Polytechnic Diploma (3 yrs) -> B.Tech / B.E.',
    qualifications: [
      'Class 12 with Physics, Chemistry & Mathematics (MPC) OR 3-Year Engineering Diploma',
      '4-Year B.Tech / B.E. (or 3-Year Lateral Entry B.Tech after Diploma via TG ECET)',
    ],
    entranceExams: [
      { name: 'TG EAPCET (formerly TS EAMCET)', conductingBody: 'JNTUH on behalf of TGCHE', officialUrl: 'https://eapcet.tgche.ac.in/' },
      { name: 'JEE Main & JEE Advanced', conductingBody: 'NTA / IITs', officialUrl: 'https://jeemain.nta.nic.in/' },
      { name: 'TG ECET (for Diploma holders)', conductingBody: 'TGCHE', officialUrl: 'https://ecet.tgche.ac.in/' },
    ],
    coreSkills: ['Mathematics & Analytical Reasoning', 'Programming (Python, C, Java)', 'Circuit & System Design', 'Structured Problem Solving'],
    careerOpportunities: [
      'Software Developer / Full-Stack Engineer',
      'Electronics & Semiconductor Engineer',
      'Civil & Infrastructure Engineer',
      'Mechanical, Robotics & EV Systems Engineer',
      'Cloud & Cybersecurity Analyst',
    ],
    telanganaContext: 'Hyderabad is a major hub for software engineering, VLSI/semiconductor R&D, and aerospace manufacturing.',
    overview: 'Engineering blends mathematics, science, and practical design to build software systems, electronics, infrastructure, and industrial machines.',
  },
  {
    id: 'medicine-health',
    title: 'Medicine, Pharmacy & Allied Health',
    domain: 'Medicine & Allied Health',
    post10thRoute: 'Intermediate BiPC (2 yrs) -> MBBS / BDS / B.Pharm / Nursing / Allied Health',
    qualifications: [
      'Class 12 with Biology (Botany & Zoology), Physics & Chemistry (BiPC)',
      'MBBS (5.5 yrs incl. internship), BDS (5 yrs), B.Pharm (4 yrs), or B.Sc Nursing (4 yrs)',
    ],
    entranceExams: [
      { name: 'NEET-UG', conductingBody: 'National Testing Agency (NTA)', officialUrl: 'https://neet.nta.nic.in/' },
      { name: 'TG EAPCET (Agriculture & Pharmacy)', conductingBody: 'JNTUH / TGCHE', officialUrl: 'https://eapcet.tgche.ac.in/' },
    ],
    coreSkills: ['Biology & Chemistry Mastery', 'Clinical Observation & Empathy', 'Patience & Attention to Detail', 'Scientific Ethics'],
    careerOpportunities: [
      'Medical Doctor (MBBS) & Specialist (after PG)',
      'Dental Surgeon (BDS) or AYUSH Practitioner',
      'Pharmacist & Pharmaceutical Researcher (B.Pharm / Pharm.D)',
      'Physiotherapist (BPT) & Registered Nurse',
      'Medical Laboratory Technologist',
    ],
    telanganaContext: 'Medical admissions in Telangana are conducted by KNRUHS (Kaloji Narayana Rao University of Health Sciences, Warangal). Hyderabad also hosts India’s Genome Valley pharma cluster.',
    overview: 'Healthcare careers serve patient care, diagnostics, pharmacology, and public health across hospitals, clinics, and biomedical research.',
  },
  {
    id: 'commerce-finance',
    title: 'Commerce, Accounting & Finance',
    domain: 'Commerce & Finance',
    post10thRoute: 'Intermediate MEC or CEC (2 yrs) -> B.Com / BBA / CA / CMA / CS',
    qualifications: [
      'Class 12 in Commerce (MEC or CEC; any stream is technically eligible for CA Foundation)',
      'Professional credentials (CA by ICAI, CMA by ICMAI, CS by ICSI) or B.Com / MBA',
    ],
    entranceExams: [
      { name: 'CA Foundation', conductingBody: 'ICAI', officialUrl: 'https://www.icai.org/' },
      { name: 'CUET-UG (Central Universities)', conductingBody: 'NTA', officialUrl: 'https://exams.nta.ac.in/CUET-UG/' },
      { name: 'TG ICET (for MBA after Graduation)', conductingBody: 'TGCHE', officialUrl: 'https://icet.tgche.ac.in/' },
    ],
    coreSkills: ['Financial Accounting', 'Taxation & Business Law', 'Spreadsheet & Data Analysis', 'Ethical Governance'],
    careerOpportunities: [
      'Chartered Accountant (CA) & Statutory Auditor',
      'Cost & Management Accountant (CMA)',
      'Corporate Financial Analyst & Banker',
      'Company Secretary (CS) & Compliance Officer',
      'Business Operations & Entrepreneurship',
    ],
    telanganaContext: 'Degree admissions to Telangana state universities (Osmania, Kakatiya, etc.) run through DOST after Intermediate.',
    overview: 'Commerce and finance professionals manage capital, audit organizations, guide taxation compliance, and run business strategy.',
  },
  {
    id: 'law-policy',
    title: 'Law, Judiciary & Public Policy',
    domain: 'Law & Public Policy',
    post10thRoute: 'Any 10+2 Stream (HEC, CEC, MPC, BiPC) -> 5-Year Integrated LL.B',
    qualifications: [
      'Class 12 pass in any stream (minimum percentage as notified by Bar Council / University)',
      '5-Year Integrated BA LL.B / BBA LL.B OR 3-Year LL.B after graduation',
    ],
    entranceExams: [
      { name: 'CLAT (for NLUs including NALSAR Hyderabad)', conductingBody: 'Consortium of NLUs', officialUrl: 'https://consortiumofnlus.ac.in/' },
      { name: 'TG LAWCET (5-Year & 3-Year LL.B)', conductingBody: 'TGCHE', officialUrl: 'https://lawcet.tgche.ac.in/' },
    ],
    coreSkills: ['Reading Comprehension & Legal Reasoning', 'Persuasive Writing & Public Speaking', 'Constitutional Awareness', 'Critical Thinking'],
    careerOpportunities: [
      'Advocate / Litigation Counsel',
      'Corporate Legal Advisor',
      'Judicial Services (Civil Judge via State Exam)',
      'Public Policy & Legislative Researcher',
    ],
    telanganaContext: 'Hyderabad is home to NALSAR University of Law (via CLAT) as well as Osmania & Kakatiya University Law Colleges (via TG LAWCET).',
    overview: 'Legal professionals interpret constitutional rights, resolve disputes, draft contracts, and advise courts, citizens, and institutions.',
  },
  {
    id: 'design-creative',
    title: 'Design, Architecture & Digital Media',
    domain: 'Design & Creative Arts',
    post10thRoute: 'Any 10+2 Stream for B.Des (MPC compulsory for B.Arch) -> B.Des / B.Arch / BFA',
    qualifications: [
      'For B.Arch: Class 12 with Physics, Chemistry & Mathematics (or 10+3 Diploma with Maths) as per Council of Architecture norms',
      'For B.Des / BFA: Class 12 pass in any stream',
    ],
    entranceExams: [
      { name: 'UCEED (for IIT B.Des incl. IIT Hyderabad)', conductingBody: 'IIT Bombay', officialUrl: 'https://www.uceed.iitb.ac.in/' },
      { name: 'NID DAT', conductingBody: 'National Institute of Design', officialUrl: 'https://admissions.nid.edu/' },
      { name: 'NATA (for B.Arch)', conductingBody: 'Council of Architecture', officialUrl: 'https://www.nata.in/' },
    ],
    coreSkills: ['Visual Storytelling & Sketching', 'User Research & Empathy', 'Spatial & Geometric Thinking', 'Digital Prototyping Tools'],
    careerOpportunities: [
      'UI/UX & Product Designer',
      'Industrial & Communication Designer',
      'Licensed Architect (B.Arch + CoA Registration)',
      'Animation, Film & Visual Effects Specialist',
    ],
    telanganaContext: 'IIT Hyderabad offers a dedicated B.Des via UCEED, and JNAFAU Hyderabad offers Architecture and Fine Arts programs.',
    overview: 'Design and architecture combine human empathy, aesthetic judgement, and technical function across physical buildings and digital products.',
  },
  {
    id: 'govt-services',
    title: 'Government, Defence & Civil Services',
    domain: 'Government & Civil Services',
    post10thRoute: 'Intermediate (Any stream; MPC for NDA technical wings) -> Graduation -> Competitive Exams',
    qualifications: [
      'NDA (Army/Navy/Air Force): Class 12 pass (Physics & Maths needed for Air Force/Navy)',
      'SSC CHSL / Railway Group C: Class 12 pass',
      'UPSC Civil Services & TGPSC Group I/II: Any Bachelor’s Degree',
    ],
    entranceExams: [
      { name: 'UPSC NDA & NA / Civil Services', conductingBody: 'UPSC', officialUrl: 'https://upsc.gov.in/' },
      { name: 'TGPSC Group Examinations', conductingBody: 'Telangana Public Service Commission', officialUrl: 'https://www.tspsc.gov.in/' },
      { name: 'SSC (CHSL / CGL)', conductingBody: 'Staff Selection Commission', officialUrl: 'https://ssc.gov.in/' },
    ],
    coreSkills: ['General Studies & Current Affairs', 'Quantitative Aptitude', 'Reading & Essay Clarity', 'Administrative Ethics'],
    careerOpportunities: [
      'IAS / IPS / IFS & Central Services',
      'Telangana State Group I & II Administrative Officers',
      'Armed Forces Commissioned Officer (NDA / CDS)',
      'Public Sector Banking & Railway Officers',
    ],
    telanganaContext: 'Choosing HEC, CEC, or MPC with a strong Bachelor’s degree builds eligibility for TGPSC Group exams and UPSC.',
    overview: 'Public service careers offer direct responsibility in governance, public infrastructure, national security, and citizen welfare.',
  },
  {
    id: 'agriculture-life',
    title: 'Agriculture, Food & Veterinary Sciences',
    domain: 'Agriculture & Life Sciences',
    post10thRoute: 'Intermediate BiPC (or Agri Diploma via POLYCET) -> B.Sc (Hons) Agriculture / B.V.Sc',
    qualifications: [
      'Class 12 with BiPC (Physics, Chemistry, Biology)',
      '4-Year B.Sc (Hons) Agriculture / Horticulture or 5.5-Year B.V.Sc & AH',
    ],
    entranceExams: [
      { name: 'TG EAPCET (Agriculture & Medical)', conductingBody: 'JNTUH / TGCHE', officialUrl: 'https://eapcet.tgche.ac.in/' },
      { name: 'ICAR AIEEA / CUET-UG', conductingBody: 'NTA / ICAR', officialUrl: 'https://icar.org.in/' },
    ],
    coreSkills: ['Crop & Soil Science', 'Agri-Biotechnology', 'Data-Driven Farm Management', 'Rural Economics'],
    careerOpportunities: [
      'Agricultural Officer & Soil Scientist',
      'Seed Technology & Agri-Business Manager',
      'Food Safety & Quality Assurance Specialist',
      'Veterinary Doctor (B.V.Sc & AH)',
    ],
    telanganaContext: 'PJTSAU (Rajendranagar, Hyderabad) and PVNRTVU are premier Telangana universities offering agriculture diplomas and degrees.',
    overview: 'Modern agricultural science applies biotechnology, soil management, and sustainable supply chains to food security and rural livelihoods.',
  },
  {
    id: 'skilled-trades',
    title: 'Applied Manufacturing, EV & Skilled Trades',
    domain: 'Skilled Trades & Industry',
    post10thRoute: 'ITI Trade (1–2 yrs) OR Polytechnic Diploma (3 yrs) -> Apprenticeship / Industry',
    qualifications: [
      'Class 10 pass -> NCVT ITI Trade Certificate OR SBTET Polytechnic Diploma',
      'Optional National Apprenticeship Certificate (NAC) via NAPS / NATS',
    ],
    entranceExams: [
      { name: 'TS POLYCET (for Diploma)', conductingBody: 'SBTET Telangana', officialUrl: 'https://polycet.sbtet.telangana.gov.in/' },
      { name: 'Telangana ITI Merit Admission', conductingBody: 'Dept. of Employment & Training', officialUrl: 'https://iti.telangana.gov.in/' },
    ],
    coreSkills: ['Electrical Safety & Wiring', 'CNC Machining & CAD', 'EV & Mechatronics Diagnostics', 'Industrial Quality Control'],
    careerOpportunities: [
      'Industrial Electrician & Automation Technician',
      'CNC Machinist & Tool Maker',
      'EV Service & Battery Diagnostics Technician',
      'Railway Loco / PSU Technical Staff',
    ],
    telanganaContext: 'Telangana Young India Skills University & Govt ITI/Advanced Training Centres partner directly with manufacturing and EV industries.',
    overview: 'Applied technical trades provide early financial independence, hands-on mastery, and strong demand in modern manufacturing and infrastructure.',
  },
];

export const VERIFIED_COLLEGES: CollegeItem[] = [
  {
    id: 'govt-poly-masab',
    name: 'Government Polytechnic, Masab Tank',
    state: 'Telangana',
    district: 'Hyderabad',
    institutionType: 'Government',
    level: 'Post-10th (Intermediate / Diploma / ITI)',
    courses: ['Diploma in Computer Engineering', 'Diploma in ECE', 'Diploma in Civil', 'Diploma in Mechanical', 'Diploma in Automobile'],
    streamTags: ['Polytechnic', 'Engineering'],
    eligibility: 'Class 10 (SSC) Pass with Mathematics',
    admissionExam: 'TS POLYCET',
    feeNote: 'Government Polytechnic tuition norms notified annually by Govt of Telangana / SBTET (tuition fee reimbursement available for eligible students via Telangana ePASS).',
    officialWebsite: 'https://sbtet.telangana.gov.in/',
    verifiedSource: 'SBTET Telangana',
  },
  {
    id: 'gie-secunderabad',
    name: 'Government Institute of Electronics (GIE), Secunderabad',
    state: 'Telangana',
    district: 'Hyderabad',
    institutionType: 'Government',
    level: 'Post-10th (Intermediate / Diploma / ITI)',
    courses: ['Diploma in Electronics & Communication', 'Diploma in Computer Engineering', 'Diploma in AI & Machine Learning', 'Diploma in Embedded Systems'],
    streamTags: ['Polytechnic', 'Technology'],
    eligibility: 'Class 10 (SSC) Pass with Mathematics',
    admissionExam: 'TS POLYCET',
    feeNote: 'Government institution fee structure regulated by SBTET Telangana; eligible categories receive ePASS fee reimbursement.',
    officialWebsite: 'https://sbtet.telangana.gov.in/',
    verifiedSource: 'SBTET Telangana',
  },
  {
    id: 'gjc-nampally',
    name: 'Government Junior Colleges (TSBIE) — Nampally & District Centres',
    state: 'Telangana',
    district: 'Hyderabad',
    institutionType: 'Government',
    level: 'Post-10th (Intermediate / Diploma / ITI)',
    courses: ['Intermediate MPC', 'Intermediate BiPC', 'Intermediate MEC', 'Intermediate CEC', 'Intermediate HEC', 'Intermediate Vocational'],
    streamTags: ['Intermediate', 'MPC', 'BiPC', 'MEC', 'CEC', 'HEC', 'Vocational'],
    eligibility: 'Class 10 (SSC / Equivalent) Pass',
    admissionExam: 'Class 10 Merit (TSBIE Admission)',
    feeNote: 'Nominal Government Junior College tuition & exam fees as prescribed by TSBIE; free textbooks provided in Govt Junior Colleges.',
    officialWebsite: 'https://tsbie.cgg.gov.in/',
    verifiedSource: 'TSBIE Telangana',
  },
  {
    id: 'tgswreis-residential',
    name: 'Telangana Social & Tribal Welfare Residential Junior Colleges (TGSWREIS / TGTWREIS)',
    state: 'Telangana',
    district: 'All 33 Districts (Statewide)',
    institutionType: 'Government',
    level: 'Post-10th (Intermediate / Diploma / ITI)',
    courses: ['Intermediate MPC', 'Intermediate BiPC', 'Intermediate MEC', 'Intermediate CEC', 'IIT/NEET Residential Coaching'],
    streamTags: ['Intermediate', 'MPC', 'BiPC', 'Commerce'],
    eligibility: 'Class 10 Pass (Category & Parental Income norms apply as per Govt of Telangana)',
    admissionExam: 'TSWRJC / TTWRJC Common Entrance Test',
    feeNote: 'Free residential education including tuition, hostel, meals, and textbooks funded by Government of Telangana.',
    officialWebsite: 'https://www.tswreis.ac.in/',
    verifiedSource: 'Govt of Telangana Residential Societies',
  },
  {
    id: 'govt-iti-mallepally',
    name: 'Government ITI, Mallepally',
    state: 'Telangana',
    district: 'Hyderabad',
    institutionType: 'Government',
    level: 'Post-10th (Intermediate / Diploma / ITI)',
    courses: ['Electrician (2 Yrs)', 'Fitter (2 Yrs)', 'COPA — Computer Operator (1 Yr)', 'Electronics Mechanic (2 Yrs)', 'Motor Vehicle Mechanic (2 Yrs)'],
    streamTags: ['ITI', 'Skilled Trades'],
    eligibility: 'Class 10 Pass (Maths & Science required for Electrician/Fitter/Electronics trades)',
    admissionExam: 'Telangana ITI Online Merit Counselling',
    feeNote: 'Government ITI nominal caution/exam fee structure under Telangana Employment & Training Dept.',
    officialWebsite: 'https://iti.telangana.gov.in/',
    verifiedSource: 'Telangana Dept. of Employment & Training',
  },
  {
    id: 'jntuh-uceh',
    name: 'JNTUH University College of Engineering, Science & Technology',
    state: 'Telangana',
    district: 'Hyderabad',
    institutionType: 'University Constituent',
    level: 'Undergraduate / Degree',
    courses: ['B.Tech CSE', 'B.Tech ECE', 'B.Tech EEE', 'B.Tech Mechanical', 'B.Tech Civil', 'B.Tech Chemical'],
    streamTags: ['Engineering', 'Technology'],
    eligibility: 'Class 12 MPC (45% aggregate, 40% reserved) OR 3-Yr Polytechnic Diploma (for Lateral Entry)',
    admissionExam: 'TG EAPCET / TG ECET',
    feeNote: 'State University constituent fee notified by Govt of Telangana / JNTUH; eligible students can apply for ePASS fee reimbursement.',
    officialWebsite: 'https://jntuhceh.ac.in/',
    verifiedSource: 'JNTUH / TGCHE',
  },
  {
    id: 'ou-uce',
    name: 'University College of Engineering, Osmania University',
    state: 'Telangana',
    district: 'Hyderabad',
    institutionType: 'University Constituent',
    level: 'Undergraduate / Degree',
    courses: ['B.E. CSE', 'B.E. AI & ML', 'B.E. ECE', 'B.E. Biomedical Engineering', 'B.E. Civil', 'B.E. Mechanical'],
    streamTags: ['Engineering', 'Technology'],
    eligibility: 'Class 12 MPC OR 3-Yr Diploma (Lateral Entry)',
    admissionExam: 'TG EAPCET / TG ECET',
    feeNote: 'Osmania University constituent college fee structure notified annually by TAFRC / OU.',
    officialWebsite: 'https://www.uceou.edu/',
    verifiedSource: 'Osmania University / TGCHE',
  },
  {
    id: 'nit-warangal',
    name: 'National Institute of Technology (NIT) Warangal',
    state: 'Telangana',
    district: 'Hanumakonda',
    institutionType: 'Autonomous / Central',
    level: 'Undergraduate / Degree',
    courses: ['B.Tech CSE', 'B.Tech ECE', 'B.Tech EEE', 'B.Tech Mechanical', 'B.Tech Chemical', 'B.Tech Biotechnology'],
    streamTags: ['Engineering', 'Technology'],
    eligibility: 'Class 12 MPC (75% aggregate or top 20 percentile in Class 12 board as per JoSAA norms)',
    admissionExam: 'JEE Main (JoSAA Counselling — 50% Home State Telangana Quota)',
    feeNote: 'Central Institute fee structure under Ministry of Education; full tuition waiver for SC/ST/PwD and families with income below Rs. 1 lakh, and 2/3 waiver for income Rs. 1–5 lakh.',
    officialWebsite: 'https://www.nitw.ac.in/',
    verifiedSource: 'NIT Warangal / JoSAA',
  },
  {
    id: 'iit-hyderabad',
    name: 'Indian Institute of Technology (IIT) Hyderabad',
    state: 'Telangana',
    district: 'Sangareddy',
    institutionType: 'Autonomous / Central',
    level: 'Undergraduate / Degree',
    courses: ['B.Tech AI', 'B.Tech CSE', 'B.Tech Electrical', 'B.Tech Engineering Physics', 'B.Des (Bachelor of Design)'],
    streamTags: ['Engineering', 'Technology', 'Design'],
    eligibility: 'Class 12 MPC for B.Tech; Any Class 12 stream for B.Des',
    admissionExam: 'JEE Advanced (for B.Tech) / UCEED (for B.Des)',
    feeNote: 'Central IIT tuition structure with Ministry of Education income-based & category tuition waivers.',
    officialWebsite: 'https://www.iith.ac.in/',
    verifiedSource: 'IIT Hyderabad / JoSAA / UCEED',
  },
  {
    id: 'osmania-medical',
    name: 'Osmania Medical College, Hyderabad',
    state: 'Telangana',
    district: 'Hyderabad',
    institutionType: 'Government',
    level: 'Undergraduate / Degree',
    courses: ['MBBS', 'B.Sc Allied Health Sciences'],
    streamTags: ['Medicine'],
    eligibility: 'Class 12 BiPC (Physics, Chemistry, Biology/Biotech & English) with minimum qualifying marks as per NMC',
    admissionExam: 'NEET-UG (KNRUHS Telangana & MCC All-India Counselling)',
    feeNote: 'Government Medical College subsidized annual tuition fee notified by Govt of Telangana Health & Family Welfare Dept.',
    officialWebsite: 'https://knruhs.telangana.gov.in/',
    verifiedSource: 'KNRUHS Telangana / NMC',
  },
  {
    id: 'kakatiya-medical',
    name: 'Kakatiya Medical College, Warangal',
    state: 'Telangana',
    district: 'Warangal',
    institutionType: 'Government',
    level: 'Undergraduate / Degree',
    courses: ['MBBS'],
    streamTags: ['Medicine'],
    eligibility: 'Class 12 BiPC with qualifying NEET-UG score',
    admissionExam: 'NEET-UG (KNRUHS Telangana & MCC Counselling)',
    feeNote: 'Government Medical College fee norms regulated by Govt of Telangana.',
    officialWebsite: 'https://knruhs.telangana.gov.in/',
    verifiedSource: 'KNRUHS Telangana / NMC',
  },
  {
    id: 'pjtsau-agri',
    name: 'Professor Jayashankar Telangana Agricultural University (PJTSAU)',
    state: 'Telangana',
    district: 'Hyderabad',
    institutionType: 'University Constituent',
    level: 'Undergraduate / Degree',
    courses: ['B.Sc (Hons) Agriculture', 'B.Tech Food Technology', 'B.Tech Agricultural Engineering', 'Diploma in Agriculture (via POLYCET)'],
    streamTags: ['Agriculture', 'Polytechnic'],
    eligibility: 'Class 12 BiPC (for B.Sc Agri) / MPC (for Agri Engg) / Class 10 (for Agri Polytechnic Diploma)',
    admissionExam: 'TG EAPCET / TS POLYCET',
    feeNote: 'State Agricultural University fee schedule published annually in the PJTSAU admission prospectus.',
    officialWebsite: 'https://www.pjtsau.edu.in/',
    verifiedSource: 'PJTSAU Official Portal',
  },
  {
    id: 'nalsar-law',
    name: 'NALSAR University of Law, Hyderabad',
    state: 'Telangana',
    district: 'Hyderabad',
    institutionType: 'University Constituent',
    level: 'Undergraduate / Degree',
    courses: ['B.A. LL.B. (Hons) — 5-Year Integrated'],
    streamTags: ['Law'],
    eligibility: 'Class 12 Pass in any stream (45% General / 40% SC/ST)',
    admissionExam: 'CLAT (Common Law Admission Test)',
    feeNote: 'Published annually by NALSAR & CLAT Consortium; Telangana domicile reservation and need-based scholarships apply.',
    officialWebsite: 'https://www.nalsar.ac.in/',
    verifiedSource: 'NALSAR / Consortium of NLUs',
  },
  {
    id: 'nizam-college',
    name: 'Nizam College (Osmania University Constituent), Hyderabad',
    state: 'Telangana',
    district: 'Hyderabad',
    institutionType: 'University Constituent',
    level: 'Undergraduate / Degree',
    courses: ['B.Com (Hons / Computers)', 'B.Sc Data Science / Physical Sciences', 'BA Economics & Public Policy', 'BBA'],
    streamTags: ['Commerce', 'Technology'],
    eligibility: 'Class 12 Pass (MEC, CEC, HEC, MPC, or BiPC depending on degree)',
    admissionExam: 'DOST Telangana Online Degree Admission',
    feeNote: 'State autonomous constituent college fee published on DOST Telangana portal.',
    officialWebsite: 'https://dost.cgg.gov.in/',
    verifiedSource: 'DOST / Osmania University',
  },
  {
    id: 'nid-ahmedabad',
    name: 'National Institute of Design (NID), Ahmedabad',
    state: 'Gujarat',
    district: 'Ahmedabad',
    institutionType: 'Autonomous / Central',
    level: 'Undergraduate / Degree',
    courses: ['B.Des Industrial Design', 'B.Des Communication Design', 'B.Des Textile & Apparel Design'],
    streamTags: ['Design'],
    eligibility: 'Class 12 Pass in any stream (Science, Commerce, or Humanities)',
    admissionExam: 'NID Design Aptitude Test (DAT Prelims + Mains)',
    feeNote: 'Institute of National Importance fee structure published each admission cycle on admissions.nid.edu.',
    officialWebsite: 'https://admissions.nid.edu/',
    verifiedSource: 'NID Admissions Portal',
  },
  {
    id: 'du-srcc',
    name: 'University of Delhi — North Campus (SRCC / Hindu / St. Stephen’s)',
    state: 'Delhi',
    district: 'New Delhi',
    institutionType: 'Autonomous / Central',
    level: 'Undergraduate / Degree',
    courses: ['B.Com (Hons)', 'BA (Hons) Economics', 'B.Sc (Hons) Mathematics / Physics', 'BA Political Science'],
    streamTags: ['Commerce', 'Law'],
    eligibility: 'Class 12 Pass with required subject combinations (e.g. Maths for Economics Hons)',
    admissionExam: 'CUET-UG + CSAS (DU Seat Allocation)',
    feeNote: 'Central University subsidized tuition structure published annually in the Delhi University UG Bulletin.',
    officialWebsite: 'https://admission.uod.ac.in/',
    verifiedSource: 'University of Delhi Admissions',
  },
];

export const VERIFIED_SCHOLARSHIPS: ScholarshipItem[] = [
  {
    id: 'telangana-epass',
    name: 'Telangana ePASS Post-Matric Scholarship & Tuition Fee Reimbursement (RTF / MTF)',
    provider: 'Government of Telangana (Social, BC, Tribal & Minority Welfare Depts)',
    providerType: 'Government (Telangana)',
    targetLevel: 'Intermediate, Polytechnic Diploma, ITI, Undergraduate & Professional Courses',
    eligibilitySummary: [
      'Domicile of Telangana studying in recognized Intermediate, Polytechnic, ITI, or Degree colleges.',
      'SC / ST / BC / EBC / Minority / Differently Abled students meeting state parental income thresholds.',
      'Minimum 75% attendance requirement for renewal.',
    ],
    benefitNote: 'Covers Reimbursement of Tuition Fee (RTF) and Maintenance/Mess Fee (MTF) as per Telangana Government norms.',
    applicationCycle: 'Annual (Typically opens Aug–Dec each academic year; verify active dates on ePASS portal)',
    officialUrl: 'https://telanganaepass.cgg.gov.in/',
    verifiedSource: 'Telangana ePASS Portal',
  },
  {
    id: 'nmms',
    name: 'National Means-cum-Merit Scholarship Scheme (NMMS)',
    provider: 'Ministry of Education, Government of India',
    providerType: 'Government (National)',
    targetLevel: 'Class 9 to Class 12 (Continuation through Intermediate)',
    eligibilitySummary: [
      'Students studying in Government, Government-aided, or Local Body schools.',
      'Parental income within the Ministry of Education threshold (Rs. 3,50,000 per annum as per latest central guidelines).',
      'Qualified in Class 8 State NMMS exam and maintaining required Class 10/11 promotion marks.',
    ],
    benefitNote: 'Rs. 12,000 per annum (Rs. 1,000/month) credited via DBT through National Scholarship Portal.',
    applicationCycle: 'Annual renewal & fresh cycles notified on NSP & SCERT Telangana',
    officialUrl: 'https://scholarships.gov.in/',
    verifiedSource: 'National Scholarship Portal (NSP)',
  },
  {
    id: 'nsp-postmatric',
    name: 'Central Sector & State Post-Matric Schemes (SC/ST/Minority/Disability)',
    provider: 'Ministry of Social Justice, Tribal Affairs & DEPwD (via NSP)',
    providerType: 'Government (National)',
    targetLevel: 'Class 11, Class 12, Polytechnic, ITI & Higher Education',
    eligibilitySummary: [
      'Indian nationals enrolled in recognized post-Class 10 courses.',
      'Category-specific family income limits and valid caste/disability certificates as specified in each NSP scheme PDF.',
    ],
    benefitNote: 'Tuition support, academic allowance, and reader/escort allowances (for Swavlamban/DEPwD scholars) via DBT.',
    applicationCycle: 'Annual cycle (Typically July–November on scholarships.gov.in)',
    officialUrl: 'https://scholarships.gov.in/',
    verifiedSource: 'National Scholarship Portal (NSP)',
  },
  {
    id: 'aicte-pragati',
    name: 'AICTE Pragati Scholarship for Girl Students',
    provider: 'All India Council for Technical Education (AICTE)',
    providerType: 'Government (National)',
    targetLevel: '1st Year Technical Diploma (Polytechnic) or B.Tech/B.E. in AICTE-approved institutions',
    eligibilitySummary: [
      'Up to two girl children per family admitted to AICTE-approved Polytechnic Diploma or Degree programmes.',
      'Family annual income not exceeding Rs. 8,00,000.',
      'Selection based on qualifying exam merit (Class 10 marks for Diploma entry).',
    ],
    benefitNote: 'Rs. 50,000 per annum for every year of study (maximum 3 years for Diploma, 4 years for Degree) towards tuition & incidentals.',
    applicationCycle: 'Annual (Submitted via National Scholarship Portal after college admission)',
    officialUrl: 'https://www.aicte-india.org/schemes/students-development-schemes/Pragati',
    verifiedSource: 'AICTE & NSP Official Guidelines',
  },
  {
    id: 'aicte-saksham',
    name: 'AICTE Saksham Scholarship for Differently Abled Students',
    provider: 'All India Council for Technical Education (AICTE)',
    providerType: 'Government (National)',
    targetLevel: '1st Year Polytechnic Diploma or Technical Degree in AICTE-approved institutions',
    eligibilitySummary: [
      'Differently abled students with disability of 40% or above.',
      'Admitted to 1st year of Diploma or Degree in an AICTE-approved institution; family income within Rs. 8,00,000/year.',
    ],
    benefitNote: 'Rs. 50,000 per annum towards tuition, books, equipment, and academic expenses.',
    applicationCycle: 'Annual (Applications accepted via National Scholarship Portal)',
    officialUrl: 'https://www.aicte-india.org/schemes/students-development-schemes/Saksham',
    verifiedSource: 'AICTE Official Portal',
  },
  {
    id: 'pm-yasasvi',
    name: 'PM YASASVI Pre/Post-Matric & Top Class Education Scheme',
    provider: 'Ministry of Social Justice & Empowerment, Govt of India',
    providerType: 'Government (National)',
    targetLevel: 'Class 9–12 & Post-Matric Courses',
    eligibilitySummary: [
      'Students belonging to OBC, EBC, and DNT categories.',
      'Annual family income below Rs. 2,50,000 (verify current ceiling in official scheme notification).',
    ],
    benefitNote: 'Covers school/hostel fees and academic allowance up to notified annual ceilings.',
    applicationCycle: 'Annual notification on NSP / Ministry portal',
    officialUrl: 'https://socialjustice.gov.in/',
    verifiedSource: 'Ministry of Social Justice & Empowerment',
  },
  {
    id: 'cbse-single-girl',
    name: 'CBSE Merit Scholarship Scheme for Single Girl Child',
    provider: 'Central Board of Secondary Education (CBSE)',
    providerType: 'Government (National)',
    targetLevel: 'Class 11 & Class 12 in CBSE-affiliated schools',
    eligibilitySummary: [
      'Single girl child of her parents who passed CBSE Class 10 examination with at least 60% marks (or notified cutoff).',
      'Continuing Class 11–12 in a CBSE-affiliated school within the notified monthly tuition fee limit.',
    ],
    benefitNote: 'Monthly merit scholarship paid directly to the student’s bank account during Class 11 & 12.',
    applicationCycle: 'Annual (Usually opens Sep–Oct on cbse.gov.in)',
    officialUrl: 'https://www.cbse.gov.in/cbsenew/scholarships.html',
    verifiedSource: 'CBSE Official Scholarships Page',
  },
  {
    id: 'vidyadhan',
    name: 'Vidyadhan Scholarship (Telangana & National Chapter)',
    provider: 'Sarojini Damodaran Foundation',
    providerType: 'Private / Foundation',
    targetLevel: 'Class 11 & Class 12 (Intermediate), extendable to Degree',
    eligibilitySummary: [
      'Students who completed Class 10 (SSC / CBSE / ICSE) in Telangana (and participating states) with strong academic marks (typically 85–90%+ or 75%+ for disability category).',
      'Annual family income within the foundation’s financial need threshold.',
    ],
    benefitNote: 'Annual scholarship support for Class 11–12 plus mentoring workshops; top performers continue receiving degree scholarships.',
    applicationCycle: 'Annual (Typically opens May–July right after Class 10 results)',
    officialUrl: 'https://www.vidyadhan.org/',
    verifiedSource: 'Vidyadhan Foundation Official Portal',
  },
];
