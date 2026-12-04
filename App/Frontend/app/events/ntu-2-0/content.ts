export const ntuEvent = {
  code: "event_ntu_2_0",
  title: "NTU 2.0",
  subtitle: "Coffee Chat with NTU",
  promise: "Ask NTU directly. Leave with a clearer next step.",
  location: "Hyderabad",
  capacity: "Limited seats",
  // From the official NTU Coffee Chat poster (One Window marketing, December 2026).
  stats: [
    { value: "#12", label: "World" },
    { value: "331K+", label: "Alumni" },
    { value: "174+", label: "Countries" },
  ],
  // Hero copy: why NTU, what the session covers, and what students leave with.
  hook: ["#12 in the world.", "Top-tier engineering, business and science.", "In Singapore, Asia's education hub."],
  about:
    "A live, in-person session with official NTU delegates. They walk you through programmes, admissions and life in Singapore, then answer your questions one to one.",
  takeaways: [
    "Which NTU programmes fit your profile",
    "What a strong application looks like",
    "Costs, scholarships and life in Singapore",
    "Career paths after NTU",
  ],
  // Plain-English facts. Verify against NTU and QS sources before publishing.
  facts: [
    { value: "#12", title: "Among the world's best", copy: "NTU is ranked 12th in the world in the QS World University Rankings 2026. That places it ahead of most universities in the US, UK and Europe." },
    { value: "1991", title: "Young, and already elite", copy: "NTU became a university in 1991. In about 35 years it has grown into one of the fastest-rising universities on the planet." },
    { value: "Singapore", title: "A safe, global city", copy: "Singapore is one of the safest countries in the world, English is spoken everywhere, and it is a business hub for all of Asia." },
    { value: "English", title: "Taught in English", copy: "Every class is taught in English, so Indian students can study without learning a new language." },
    { value: "200 ha", title: "A campus like a park", copy: "The campus is Singapore's largest, with green, garden-covered buildings that are often named among the most beautiful in the world." },
    { value: "Strong in", title: "Engineering, tech and business", copy: "NTU is best known for engineering, computer science, AI and materials, plus Nanyang Business School and a medical school run with Imperial College London." },
    { value: "331K+", title: "A huge alumni network", copy: "More than 331,000 graduates work across 174+ countries, so you join a network that opens doors almost anywhere." },
    { value: "Careers", title: "Built for jobs", copy: "Singapore is home to the Asia offices of global companies, and NTU courses include internships that connect you with them." },
  ],
  sessions: [
    { value: "2026-12-11", label: "Friday, 11 December" },
    { value: "2026-12-12", label: "Saturday, 12 December" },
  ],
  topics: [
    {
      title: "Programmes and academic fit",
      copy: "Understand how to ask better questions about courses, learning environments and your own goals.",
    },
    {
      title: "Applications and next steps",
      copy: "Get a clearer view of the decisions and preparation involved in planning your journey.",
    },
    {
      title: "Student life in Singapore",
      copy: "Explore the questions that matter beyond a brochure, from campus experience to adapting abroad.",
    },
    {
      title: "Careers and global perspective",
      copy: "Discuss how students can evaluate education choices in the context of longer-term ambitions.",
    },
  ],
} as const;
