export const siteData = {
  personalInfo: {
    name: "Adeyemi Olusola",
    title: "Full-Stack Software Engineer & Cloud Specialist",
    email: "olusolaadeyemi8@gmail.com",
    location: "Lagos, Nigeria · UTC+1",
    availability: "Available — Open to work",
    github: "github.com/emarkees",
    linkedin: "linkedin.com/in/eadeyemi",
    roles: ["Full-Stack Mobile & Desktop Software Engineer", "MLOP", "Technical Mentor"],
    heroDescription: "Crafting modern, high-performance web, mobile, and AI-native applications with clean user interfaces and resilient architectures. Deep expertise in **React**, **Next.js**, **React Native**, **TypeScript**, and **Tailwind CSS** — paired with backend ecosystems like **Go**, **Node.js**, **Ruby on Rails**, **Python**, and **Laravel**.",
    aboutParagraphs: [
      "I'm a **Full-Stack Software Engineer** passionate about building intuitive, performant web and mobile applications that deliver exceptional user experiences and measurable business impact.",
      "My engineering philosophy centers on **clean code, developer experience, and high reliability**. Whether building client-facing platforms, designing Go & PostgreSQL backends, or developing AI-native software through **Learn2Earn**, I thrive on delivering clean, maintainable systems.",
      "In addition to engineering production software, I mentored emerging developers at **Microverse** (2023–2026), guiding 20+ students through code reviews, debugging strategies, and engineering best practices."
    ]
  },
  stats: [
    { value: "4+", label: "Years of Professional Experience" },
    { value: "20+", label: "Mentees Guided" },
    { value: "99.9%", label: "Client Satisfaction Rate" },
    { value: "2×", label: "Cloud Certifications" }
  ],
  archive: {
    headerStats: [
      { value: "10", symbol: "+", label: "Projects Completed" },
      { value: "20", symbol: "+", label: "Mentees Guided" }
    ],
    filterTabs: [
      { name: "All", count: 10 },
      { name: "Frontend", count: 6 },
      { name: "Full-Stack", count: 4 },
      { name: "Open Source / Mentorship", count: 2 }
    ]
  },
  impactHighlights: [
    "Built and maintained 4 production applications (web, admin portal, React Native mobile app, billing service) in a Turborepo monorepo at EcoTrack, backed by a Go (Chi) API and 14 relational PostgreSQL migrations.",
    "Delivered 3 paid production client platforms across the UK and Nigeria (shombyhall.co.uk, Precious Crown Foundation, Unity Cooperative) with Paystack/Flutterwave webhooks, RBAC, and double-entry ledgers.",
    "Engineered real-time GPS rider tracking and order notifications (<5-second sync) using Socket.IO and Redis Pub/Sub alongside a 6-engineer team on FlowMart.",
    "Mentored 20+ software engineers via structured pull request reviews at Microverse; maintained a 95% client satisfaction rate and cut bug turnaround by 20% at IGATE."
  ],
  resume: {
    experience: [
      {
        id: "ecotrack",
        role: "Full-Stack Developer",
        company: "EcoTrack Technologies",
        location: "Remote",
        timeline: "2024 — Present",
        description: "Built and maintained 4 TypeScript applications and services (Next.js web, Vite admin portal, React Native Expo mobile app, billing service) in a Turborepo monorepo, featuring 3-step LASRRA/NIN & OTP mobile onboarding, 14 ACID-compliant PostgreSQL migrations, and a Go (Chi) double-entry EcoToken API.",
        technologies: ["Next.js", "React Native", "Expo", "TypeScript", "Go", "Chi", "PostgreSQL", "Turborepo", "Tailwind CSS"]
      },
      {
        id: "contracts",
        role: "Full-Stack Developer (Contract)",
        company: "Independent Client Contracts (Shomby Hall, Precious Crown)",
        location: "Remote (UK & Nigeria)",
        timeline: "2023 — 2024",
        description: "Solely delivered 2 paid production client platforms: Shomby Banqueting Hall (shombyhall.co.uk) reservation storefront and Precious Crown Foundation donor management portal with 2 integrated payment gateways (Flutterwave, Paystack) and Laravel Sanctum RBAC authentication.",
        technologies: ["Next.js", "React", "TypeScript", "Node.js", "Laravel", "PostgreSQL", "Paystack"]
      },
      {
        id: "microverse",
        role: "Technical Mentor & Code Reviewer (Part-Time)",
        company: "Microverse",
        location: "Remote",
        timeline: "2023 — 2026",
        description: "Mentored 20+ international developers through structured pull request reviews, component architecture refactoring, and production debugging sessions across React and JavaScript projects.",
        technologies: ["JavaScript", "React.js", "Redux", "Code Review", "Mentorship", "Git/GitHub"]
      },
      {
        id: "so-you-think-you-can-code",
        role: "Software Developer",
        company: "So You Think You Can Code",
        location: "Remote",
        timeline: "2022 — 2024",
        description: "Developed scalable web applications using React.js, JavaScript, HTML5, CSS3, and Tailwind CSS, collaborating across engineering teams to deliver complex UI features and improve maintainability.",
        technologies: ["React.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"]
      },
      {
        id: "igate",
        role: "Frontend Developer",
        company: "IGATE",
        location: "Lagos, Nigeria",
        timeline: "2022 — 2023",
        description: "Delivered responsive production web applications using React.js, JavaScript, and Tailwind CSS while maintaining a 95% client satisfaction rate. Reduced issue resolution turnaround time by 20% through systematic debugging workflows.",
        technologies: ["React.js", "JavaScript", "HTML5", "Tailwind CSS", "CSS3", "Debugging"]
      }
    ],
    education: [
      {
        degree: "AI Engineer Training Program (AI-Native Software Engineering)",
        institution: "Learn2Earn (learn2earn.ng)",
        timeline: "2026 — Present"
      },
      {
        degree: "Full-Stack Web Development Program",
        institution: "Microverse",
        timeline: "2023 — 2024"
      },
      {
        degree: "B.Sc. Forestry and Wildlife Management",
        institution: "Federal University of Agriculture, Abeokuta (FUNAAB)",
        timeline: "2014 — 2019"
      }
    ],
    certifications: [
      "Microverse Ruby on Rails Module — Microverse",
      "Microverse React & Redux Module — Microverse",
      "Microverse JavaScript Module — Microverse",
      "JavaScript Algorithms and Data Structures — freeCodeCamp",
      "Responsive Web Design — freeCodeCamp",
    ]
  }
};