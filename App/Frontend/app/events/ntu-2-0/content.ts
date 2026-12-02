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
