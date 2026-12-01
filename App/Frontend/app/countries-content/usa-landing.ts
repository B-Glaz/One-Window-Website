import type { LandingContent } from "./landing-types";

export const usaLandingContent = {
  // SHARED CONTACT
  phone: {
    display: "9154 89 89 44",
    href: "tel:+919154898944",
  },
  // SECTION NAVIGATION
  navigation: [
    ["Overview", "overview"],
    ["Universities", "universities"],
    ["Eligibility", "eligibility"],
    ["Admissions", "admissions"],
    ["Cost", "cost"],
    ["Scholarships", "scholarships"],
    ["Visa", "visa"],
    ["Intakes", "intakes"],
    ["Student life", "student-life"],
    ["Careers", "careers"],
    ["FAQs", "faqs"],
  ],
  // 01. HERO
  hero: {
    eyebrow: "USA admissions guidance for Indian students",
    title: "Turn your USA ambition into a clear application plan.",
    description:
      "Get a university shortlist based on your profile, a realistic budget view and an application roadmap built around your course, intake and goals.",
    primaryCta: "Plan my USA applications",
    secondaryCta: "Call a USA advisor",
    formEyebrow: "Free USA consultation",
    formTitle: "Tell us where you want to go.",
    proofPoints: [
      "Profile based shortlist",
      "Application roadmap",
      "Funding and visa guidance",
    ],
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=82",
    imageAlt:
      "Students walking through a leafy university campus in the United States",
  },
  // 02. OVERVIEW
  highlights: [
    ["Flexible course selection options", "Explore majors, minors, electives and interdisciplinary pathways across a wide range of programmes."],
    ["Strong research and innovation ecosystem", "Learn through labs, faculty projects and research connected to industry and emerging fields."],
    ["Multicultural campus experience", "Study alongside students from around the world while accessing academic support, student clubs and diverse communities."],
  ],
  reasons: [
    ["Practical exposure", "Projects, laboratories, campus organisations and eligible practical training can connect classroom learning with real world contexts."],
    ["Wide choice of universities & programmes", "Public universities, private colleges, liberal arts institutions and community colleges create different academic and budget pathways."],
    ["Industry-linked learning opportunities", "Many programmes connect coursework with employers, research centres and applied projects, while graduate routes range from professional to research focused."],
  ],
  // 03. UNIVERSITIES AND FIELDS
  universities: {
    intro:
      "The right university is the one that fits your academic profile, budget, learning style and career direction. Rankings are one input, not the entire decision.",
    types: [
      ["Research universities", "Broad programme choice, advanced facilities and strong research activity."],
      ["Liberal arts colleges", "Smaller undergraduate communities with interdisciplinary learning and close faculty interaction."],
      ["Public universities", "Large campuses and wide course portfolios; international tuition varies by institution."],
      ["Community colleges", "Two year programmes that can offer a more affordable route before transferring to a four year institution."],
    ],
    fields: [
      "Computer Science & AI",
      "Engineering",
      "Business & Analytics",
      "Life Sciences",
      "Design & Media",
      "Public Policy",
      "Finance",
      "Data Science",
    ],
  },
  // 04. ELIGIBILITY
  eligibility: [
    ["Academic record", "Secondary school credentials for undergraduate study or a recognised bachelor’s degree for postgraduate study. Required grades and prerequisites differ by programme."],
    ["English proficiency", "Universities may accept tests such as TOEFL, IELTS, PTE or Duolingo English Test. Minimum scores and waiver rules vary."],
    ["Standardised tests", "SAT, ACT, GRE or GMAT policies vary by institution. Many programmes make tests optional, while others still require or recommend scores."],
    ["Application materials", "Transcripts, recommendations, essays or statements, a résumé for some programmes, and portfolios or prerequisites for selected courses."],
  ],
  // 05. ELIGIBILITY CTA
  eligibilityCta: {
    eyebrow: "Find your fit",
    title: "Find Universities That Match My Profile",
    label: "Find Universities That Match My Profile",
  },
  // 06. ADMISSIONS PROCESS
  admissions: [
    ["01", "Define your direction", "Clarify course interests, preferred locations, budget and intake."],
    ["02", "Build a balanced shortlist", "Compare curriculum, outcomes, requirements, total cost and campus fit."],
    ["03", "Prepare your evidence", "Arrange transcripts, test scores, recommendations, essays and financial documents."],
    ["04", "Submit with control", "Track university portals, document requests, interviews and individual deadlines."],
    ["05", "Evaluate decisions", "Compare offers, funding, conditions, programme fit and total cost before committing."],
    ["06", "Prepare for your visa", "After accepting an offer, work through the I-20, SEVIS and F-1 process."],
  ],
  // 07. COSTS
  costs: [
    ["Public four year tuition & fees", "$9,800 average", "NCES 2022 to 2023 public institution average; international rates are often higher than local resident rates."],
    ["Private nonprofit tuition & fees", "$40,700 average", "NCES 2022 to 2023 private nonprofit average before institutional aid."],
    ["Housing, food & daily living", "Varies widely", "City, accommodation type, transport and personal spending materially change the budget."],
    ["Health insurance, books & fees", "Plan separately", "University insurance, programme fees, supplies and travel may sit outside headline tuition."],
  ],
  // 08. SCHOLARSHIPS AND FUNDING
  scholarships: [
    ["Scholarships for bachelor's studies", "Explore funding opportunities that recognise achievement and support undergraduate ambitions. One Window can help identify suitable awards, understand eligibility and prepare focused applications."],
    ["Academic merit scholarships", "Awards recognising strong academic performance and achievement."],
    ["Need-based financial aid", "Support assessed against your family's financial circumstances; policies for international applicants differ substantially by institution."],
    ["Leadership and talent scholarships", "Opportunities recognising community impact, leadership, sporting ability or creative talent."],
    ["Tata Scholarship at Cornell University",
      "Who can apply: Students who attended secondary school in India, receive undergraduate admission to Cornell and qualify for need-based financial aid. Funding: Need-based support determined by Cornell, rather than a fixed scholarship amount. Supports approximately 20 scholars at any one time. Duration: Up to eight semesters, or ten semesters for the five-year architecture programme, while financial need continues. Additional semesters for double majors or dual degrees are excluded. Selection preferences: Architecture, engineering, applied economics and management, sciences and social sciences. How to apply: Submit Cornell's admission application and financial aid application, including the CSS Profile. Eligible applicants are considered without a separate Tata scholarship application. International applicants must request aid when applying for admission. Official details: Cornell Tata Scholars."],
    ["University and subject awards", "Funding linked to the chosen institution, programme or applicant background."],
    ["Niche STEM scholarships", "Industry-funded awards may support participation in computing, including students from groups historically underrepresented in technology. The published 2025-26 North America round of the Generation Google Scholarship offered US$10,000 for US-based study to eligible bachelor's students in computer science, computer engineering or closely related fields. Check Google's next published call for current availability, eligibility and award values."],
    ["Karsh International Scholarship at Duke University", "Who can apply: International first-degree applicants with strong academic preparation and demonstrated financial need. Applicants with US citizenship, including dual US citizenship, are ineligible. Funding: Tuition, accommodation, meals, mandatory fees, demonstrated need beyond those costs and three summers of funding for research, unpaid internships or related academic opportunities. How to apply: Apply to Duke and request financial aid, submitting the required financial documents. No separate scholarship application or nomination is required. Official details: Duke Karsh International Scholars Program."],
    ["Cornelius Vanderbilt Scholarship at Vanderbilt University", "Who can apply: Outstanding first-year applicants, including international students, demonstrating academic achievement, leadership and contributions outside the classroom. Funding: Full tuition plus a one-time summer stipend for an immersive experience. Accommodation and meals are not automatically included in this merit award. Renewal: Renewable through four undergraduate years, subject to satisfactory academic performance. How to apply: Submit the admission application, then complete the scholarship application through MyAppVU. Published deadline: 1 December 2026 for the current application round. Official details: Cornelius Vanderbilt Scholarship."],
    ["Inlaks Shivdasani and Fulbright Eligibility", "The following schemes support study after graduation and should appear under postgraduate funding on the website. Inlaks Shivdasani Foundation Scholarship: the published 2026 scheme provides up to US$120,000 towards tuition, living expenses, one-way travel, visa costs and a health allowance for eligible Indian graduates, subject to field exclusions and the next call's rules. Fulbright-Nehru Master's Fellowships: the published 2026-27 scheme requires qualifying bachelor's-level education with at least 55%, at least three years of relevant full-time paid work and leadership experience, with additional qualification rules for three-year bachelor's holders. J N Tata Endowment Loan Scholarship: overseas postgraduate, doctoral and postdoctoral study; undergraduate study is explicitly ineligible. The Endowment is a repayable loan scholarship distinct from Cornell's Tata Scholarship."],
    ["Plan funding alongside admissions", "One Window helps students assess eligibility, prepare scholarship essays and financial documents, and track university-specific deadlines. Awards remain subject to the provider's selection and renewal conditions."],
    ["How One Window Helps", "Get support with scholarship shortlisting, eligibility checks, essays, supporting documents, interview preparation and deadline planning. Awards depend on eligibility and selection. Availability, coverage and renewal conditions vary by scholarship and intake."],
  ],
  // 09. VISA PROCESS
  visaSteps: [
    "Receive admission from an institution approved by SEVP and obtain Form I-20.",
    "Pay the required SEVIS I-901 fee and keep the receipt.",
    "Complete the DS-160 nonimmigrant visa application accurately.",
    "Pay the applicable visa application fee and schedule the interview.",
    "Prepare your passport, I-20, DS-160 confirmation, academic records and funding evidence.",
    "Attend the interview. A visa permits travel to a U.S. port of entry; admission is decided by CBP.",
  ],
  // 10. INTAKES
  intakes: [
    ["Fall · August to September", "The broadest programme choice. Many undergraduate deadlines fall between November and January for the following academic year."],
    ["Spring · Jan", "A useful alternative for selected universities and programmes; availability and funding may be narrower."],
    ["Summer · May to June", "More common for selected courses, pathway programmes and short term study than for full degree entry."],
  ],
  // 11. STUDENT LIFE
  life: {
    // STUDENT LIFE IMAGE: Replace with a wide image showing genuine campus activity.
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=82",
    imageAlt: "University students celebrating together on an American campus",
    items: [
      ["Where you live", "Choose among residence halls, shared apartments, homestays and private rentals based on campus rules and budget."],
      ["How you settle in", "International offices, academic advisers, writing centres, health services and student clubs can support the transition."],
      ["What to budget for", "Plan for deposits, utilities, local transport, phone service, winter clothing and travel, not only rent and food."],
    ],
  },
  // 12. CAREERS
  careers: [
    ["Campus and curricular experience", "Eligible students may explore work on campus or authorised Curricular Practical Training where it forms part of the curriculum. Rules must be confirmed with the university DSO."],
    ["Optional Practical Training", "Eligible F-1 students may apply for temporary work authorisation related to their field of study. Approval is not automatic and students must follow USCIS and SEVP requirements."],
    ["STEM OPT extension", "Qualifying graduates with eligible STEM degrees may be able to seek a 24 month extension after completing OPT, subject to current rules and employer requirements."],
  ],
  // 13. FAQS
  faqs: [
    ["When should I start planning for the USA?", "Ideally 12 to 18 months before your intended intake. This gives you time for research, tests if required, essays, recommendations, funding and visa preparation."],
    ["Do all U.S. universities require the SAT, GRE or GMAT?", "No. Testing policies vary by university, programme and intake. Check the official admissions page for every programme on your shortlist."],
    ["Can international students receive scholarships?", "Yes, but availability and award size vary. Some universities offer merit awards, some offer aid based on financial need, and graduate departments may offer assistantships or fellowships."],
    ["How much money should my family plan for?", "Use each university’s published cost of attendance, not tuition alone. Include housing, meals, insurance, books, travel, visa costs and a sensible contingency."],
    ["Does an F-1 visa guarantee entry or employment?", "No. A visa allows you to seek entry at a U.S. port of entry, and CBP makes the admission decision. Employment and practical training require separate eligibility and authorisation."],
    ["Can One Window help after I receive offers?", "Yes. The team can help you compare programme fit, funding, conditions, documentation and the next steps toward enrolment and visa preparation."],
  ],
  // 14. FINAL CONSULTATION CTA
  finalCta: {
    eyebrow: "Your next step",
    title: "Get a personalised USA study roadmap.",
    description:
      "Share your academic background, preferred course and intended intake. One Window will help you identify the decisions, documents and timelines that matter next.",
    benefits: [
      "University options matched to your profile",
      "A clearer application and intake timeline",
      "Practical guidance on budget, funding and visa preparation",
    ],
  },
  mobileCta: "Get guidance",
  // REFERENCE LINKS
  sources: [
    ["EducationUSA: complete your application", "https://educationusa.state.gov/your-5-steps-us-study/complete-your-application/undergraduate"],
    ["EducationUSA: finance your studies", "https://educationusa.state.gov/your-5-steps-us-study/finance-your-studies"],
    ["NCES: price of undergraduate attendance", "https://nces.ed.gov/programs/coe/indicator/cua/undergrad-cost-attendance"],
    ["U.S. Department of State: student visas", "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html"],
    ["DHS Study in the States: practical training", "https://studyinthestates.dhs.gov/students/training-opportunities-in-the-united-states"],
    ["Cornell University: first-year applicants", "https://admissions.cornell.edu/how-to-apply/first-year-applicants"],
    ["Duke University: Karsh International Scholars Program", "https://ousf.duke.edu/merit-scholarships/karsh-international-scholars-program/"],
    ["Vanderbilt University: signature scholarships", "https://www.vanderbilt.edu/scholarships/signature/"],
    ["Generation Google Scholarship", "https://www.google.com/about/careers/applications/buildyourfuture/scholarships/generation-google-scholarship"],
    ["Inlaks Shivdasani Foundation Scholarship", "https://inlaksfoundation.org/opportunities/scholarship/"],
    ["Fulbright-Nehru Master's Fellowships", "https://usief.org.in/fulbright-fellowships/fellowships-for-indian-citizen/fulbright-nehru-masters-fellowships/"],
    ["J N Tata Endowment eligibility criteria", "https://jntataendowment.org/eligibility-criteria/"],
  ],
  // PAGE HEADINGS AND NOTES (around the lists above)
  page: {
    countryName: "USA",
    overview: {
      title: "Why study in the USA?",
      text: "The US higher education system offers flexibility, academic depth and opportunities to combine classroom learning with research, internships and campus experiences.",
    },
    universitiesTitle: "Types of Universities & Courses",
    eligibility: {
      title: "Eligibility",
      copy: "Requirements vary by programme and institution. Verify the official admissions page for every course because grades, prerequisites, test policies and document formats can change by intake.",
    },
    applications: {
      title: "Application process",
      copy: "Start early, work backwards from each deadline and maintain one reliable record of requirements, documents and decisions.",
    },
    cost: {
      title: "Cost",
      copy: "Planning note: These USA figures are references rather than quotes. Use each institution's current published fees and cost-of-attendance guidance before deciding.",
      note: "NCES averages describe U.S. institutions broadly. International tuition and individual university budgets can differ significantly.",
      link: {
        label: "View NCES source",
        source: 2,
      },
    },
    scholarships: {
      title: "Find the funding route that fits",
      copy: "Funding options vary by study level, provider and intake. Awards remain subject to each provider's eligibility, selection and renewal conditions.",
      guide: {
        label: "Read the Fulbright-Nehru Master's Fellowship guide",
        href: "/blog/fulbright-nehru-masters-fellowship-for-indian-students",
      },
    },
    visa: {
      title: "Student visa",
      copy: "The F-1 process begins after an eligible institution admits you. Requirements, fees and appointment availability can change, so use U.S. government guidance and your university's Designated School Official.",
      link: {
        label: "Check official student visa guidance",
        source: 3,
      },
      card: {
        label: "Current official reference",
        title: "The listed F/M visa application fee is US$185.",
        text: "Verify the current visa and SEVIS fees before paying. A visa does not guarantee admission at the port of entry.",
      },
    },
    intakesTitle: "Intakes and deadlines",
    lifeTitle: "Student life",
    careers: {
      title: "Career opportunities",
      copy: "Practical training is regulated authorisation, not a job promise. Eligibility depends on immigration status, programme, timing and approval.",
      link: {
        label: "Read DHS practical training guidance",
        source: 4,
      },
    },
    faqTitle: "Frequently asked questions",
    formTitle: "Tell us about your study plans",
  },
} as const satisfies LandingContent;
