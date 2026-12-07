const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

// Ensure output folder exists
const outputDir = path.join(__dirname, "public");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// ------------------------------------------------------------
// PDF CONFIGURATION (US Standard Letter & ATS standard margins)
// ------------------------------------------------------------
const PAGE_MARGIN = 36; // 0.5 inch (US ATS standard margin)

const doc = new PDFDocument({
  size: "LETTER", // US Standard Size (8.5 x 11 inches)
  margins: {
    top: PAGE_MARGIN,
    bottom: PAGE_MARGIN,
    left: PAGE_MARGIN,
    right: PAGE_MARGIN,
  },
  info: {
    Title: "Adeyemi Olusola - Full-Stack Software Engineer Resume",
    Author: "Adeyemi Olusola",
    Subject: "Full-Stack Software Engineer Resume",
    Keywords:
      "Full-Stack Software Engineer, React, Next.js, React Native, Expo, TypeScript, JavaScript, Go, Chi, Fiber, Node.js, Laravel, PostgreSQL, Redis, Docker, CI/CD",
  },
});

const outputPath = path.join(outputDir, "Adeyemi_Olusola_Resume.pdf");
const output = fs.createWriteStream(outputPath);
doc.pipe(output);

// ------------------------------------------------------------
// FONTS & TYPOGRAPHY
// ------------------------------------------------------------
const FONT_REGULAR = "Helvetica";
const FONT_BOLD = "Helvetica-Bold";

const COLOR_TEXT = "#000000"; // Pure black for maximum ATS compatibility

const LEFT_MARGIN = PAGE_MARGIN;
const RIGHT_MARGIN = doc.page.width - PAGE_MARGIN;
const PAGE_WIDTH = RIGHT_MARGIN - LEFT_MARGIN;

// ------------------------------------------------------------
// RESUME DATA
// ------------------------------------------------------------
const resume = {
  personal: {
    name: "Adeyemi Olusola",
    headline: "Full-Stack Software Engineer",
    email: "olusolaadeyemi8@gmail.com",
    phone: "+234 812 402 9219",
    location: "Lagos, Nigeria",
    linkedin: "https://linkedin.com/in/eadeyemi",
    github: "https://github.com/emarkees",
    portfolio: "https://adeyemidev.vercel.app",
  },
  summary:
    "Full-Stack Software Engineer with 4+ years of production experience (since 2022) building and scaling web, mobile, and backend API systems, currently advancing in AI-native software engineering. Skilled in React, Next.js, React Native, TypeScript, Go, Ruby on Rails, Python, Node.js, Laravel, PostgreSQL, and Docker.",
  impact: [
    "Built and maintained 4 production applications (web, admin portal, React Native mobile app, billing service) in a Turborepo monorepo at EcoTrack, backed by a Go (Chi) API and 14 relational PostgreSQL migrations.",
    "Delivered 3 paid production client platforms across the UK and Nigeria (shombyhall.co.uk, Precious Crown Foundation, Unity Cooperative) with Paystack/Flutterwave webhooks, RBAC, and double-entry ledgers.",
    "Engineered real-time GPS rider tracking and order notifications (<5-second sync) using Socket.IO and Redis Pub/Sub alongside a 6-engineer team on FlowMart.",
    "Mentored 20+ software engineers via structured pull request reviews at Microverse; maintained a 95% client satisfaction rate and cut bug turnaround by 20% at IGATE.",
  ],
  skills: [
    { title: "Languages & AI", value: "TypeScript, JavaScript, Go, Ruby, Python (AI Engineering), PHP, SQL" },
    { title: "Frontend & Mobile", value: "React, Next.js, React Native, Expo, Redux, Tailwind CSS, HTML5, CSS3" },
    { title: "Backend & APIs", value: "Go (Chi, Fiber), Node.js, Express, Ruby on Rails, Laravel, RESTful APIs, Socket.IO" },
    { title: "Cloud & DevOps", value: "Docker, GitHub Actions, EAS CI/CD, Linux, Git" },
    { title: "Databases", value: "PostgreSQL, MySQL, MongoDB, Redis" },
  ],
  experience: [
    {
      company: "EcoTrack Technologies",
      location: "Remote | Technology & Waste Management Platform",
      role: "Full-Stack Developer",
      timeline: "2024 – Present",
      bullets: [
        "Built and maintained 4 TypeScript applications (Next.js web, Vite admin portal, React Native Expo mobile app, billing service) inside a unified Turborepo monorepo.",
        "Architected Go (Chi) REST APIs with PostgreSQL (pgx), JWT authentication, RBAC middleware, Docker containers, and 14 ACID SQL migrations powering billing splits and double-entry EcoToken ledgers.",
      ],
      technologies: "Next.js, React Native, Expo, TypeScript, Go (Chi), PostgreSQL, Docker, Turborepo",
    },
    {
      company: "Microverse",
      location: "Remote",
      role: "Technical Mentor & Code Reviewer (Part-Time)",
      timeline: "2023 – 2026",
      bullets: [
        "Mentored 20+ international developers through structured pull request reviews, architecture refactoring, and production debugging across React, Redux, and Ruby on Rails codebases.",
        "Enforced clean code standards, relational database modeling best practices, and Git branching workflows.",
      ],
      technologies: "JavaScript, React, Redux, Ruby on Rails, PostgreSQL, Git",
    },
    {
      company: "Independent Client Contracts",
      location: "Remote (UK & Nigeria) — Shomby Hall, Precious Crown, Ovalpro",
      role: "Full-Stack Developer (Contract)",
      timeline: "2023 – 2024",
      bullets: [
        "Architected Laravel (PHP) REST APIs with Sanctum token auth, role-based access control (Spatie), queued jobs, and relational PostgreSQL schemas across 3 paid client platforms.",
        "Delivered Next.js and React frontends integrated with Paystack and Flutterwave payment gateways, server-side webhook verification, and automated database ledger persistence.",
      ],
      technologies: "Next.js, React, Laravel, PHP, PostgreSQL, TypeScript, Paystack, Flutterwave",
    },
    {
      company: "So You Think You Can Code",
      location: "Remote",
      role: "Software Developer",
      timeline: "2022 – 2024",
      bullets: [
        "Engineered scalable React and Tailwind CSS interfaces backed by RESTful backend endpoints, structured payload validation, and relational database persistence.",
        "Collaborated across engineering teams to design API data contracts, state synchronization, and responsive UI architecture.",
      ],
      technologies: "React, JavaScript, Tailwind CSS, REST APIs, SQL",
    },
    {
      company: "IGATE",
      location: "Lagos, Nigeria",
      role: "Frontend Developer",
      timeline: "2022 – 2023",
      bullets: [
        "Delivered responsive production web applications using React, JavaScript, and Tailwind CSS while maintaining a 95% client satisfaction rate.",
        "Implemented client-side schema validation, auth session persistence, and systematic API debugging workflows that reduced issue turnaround time by 20%.",
      ],
      technologies: "React, JavaScript, Tailwind CSS, REST APIs",
    },
  ],
  projects: [
    {
      name: "Unity Cooperative",
      role: "Full-Stack Engineer",
      url: "",
      urlLabel: "",
      bullet:
        "Built a cooperative fintech mobile app paired with a Go backend using 3 isolated PostgreSQL schemas (auth, banking, audit), Redis idempotency locks, rate limiting, Helmet security headers, and EAS CI/CD builds.",
      stack: "Frontend: React Native (Expo, NativeWind) | Backend: Go (Fiber v2) | Database: PostgreSQL 16, Redis 7",
    },
    {
      name: "Shomby Banqueting Hall",
      role: "Full-Stack Engineer",
      url: "https://shombyhall.co.uk",
      urlLabel: "shombyhall.co.uk",
      bullet:
        "Built and shipped a UK luxury venue reservation storefront and booking API with customizable decor packages, inquiry persistence, and technical SEO optimizations.",
      stack: "Frontend: Next.js, TypeScript, Tailwind CSS | Backend: Laravel (PHP), Sanctum | Database: PostgreSQL",
    },
    {
      name: "Precious Crown Foundation",
      role: "Full-Stack Developer",
      url: "https://preciouscrownsfoundation.org/",
      urlLabel: "preciouscrownsfoundation.org",
      bullet:
        "Engineered a nonprofit donor management platform and admin dashboard automating recurring Flutterwave and Paystack donations with Sanctum RBAC and model observers.",
      stack: "Frontend: React, Redux | Backend: Laravel (PHP), Sanctum | Database: PostgreSQL",
    },
    {
      name: "FlowMart",
      role: "Lead Full-Stack Engineer (2025)",
      url: "https://flowmart-opal.vercel.app",
      urlLabel: "flowmart-opal.vercel.app",
      bullet:
        "Led a 6-engineer team building a 3-mode commerce and delivery PWA with <5-second real-time GPS rider sync via Socket.IO + Redis Pub/Sub and Paystack escrow webhook verification.",
      stack: "Frontend: React, TypeScript, PWA | Backend: Node.js, Express, Socket.IO | Database: PostgreSQL, Redis",
    },
    {
      name: "Ovalpro Services",
      role: "Full-Stack / Frontend Developer",
      url: "https://overproservices.com",
      urlLabel: "overproservices.com",
      bullet:
        "Developed a responsive corporate services platform with streamlined service discovery, fast static asset delivery, and optimized client inquiry workflows.",
      stack: "Frontend: React, TypeScript, Tailwind CSS | Backend/Infra: REST Inquiry Workflows",
    },
  ],
  education: [
    {
      school: "Learn2Earn — AI-Native Software Engineering Program",
      degree: "2-Year Project-Based AI & Full-Stack Engineering Fellowship",
      location: "Lagos, Nigeria",
      timeline: "2026 – Present",
    },
    {
      school: "Microverse — Full-Stack Web Development Program",
      degree: "Full-Stack Web Development (JavaScript, React, Redux, Ruby on Rails)",
      location: "San Francisco, CA (Remote)",
      timeline: "2023 – 2024",
    },
    {
      school: "Federal University of Agriculture, Abeokuta (FUNAAB)",
      degree: "Bachelor of Science (B.Sc.), Forestry and Wildlife Management",
      location: "Ogun State, Nigeria",
      timeline: "2014 – 2019",
    },
  ],
  certifications: [
    "Microverse Full-Stack Modules: Ruby on Rails, React & Redux, JavaScript — Microverse",
    "JavaScript Algorithms & Data Structures; Responsive Web Design — freeCodeCamp",
  ],
  publications: [
    "A Journey of Growth and Impact",
  ],
};

// ------------------------------------------------------------
// RENDER HELPERS
// ------------------------------------------------------------

function renderHeader() {
  doc
    .font(FONT_BOLD)
    .fontSize(20)
    .fillColor(COLOR_TEXT)
    .text(resume.personal.name, LEFT_MARGIN, doc.y, { align: "center", width: PAGE_WIDTH });

  if (resume.personal.headline) {
    doc.moveDown(0.1);
    doc
      .font(FONT_BOLD)
      .fontSize(11)
      .fillColor(COLOR_TEXT)
      .text(resume.personal.headline.toUpperCase(), LEFT_MARGIN, doc.y, {
        align: "center",
        width: PAGE_WIDTH,
      });
  }

  doc.moveDown(0.18);

  const headerItems = [
    { label: resume.personal.location },
    { label: resume.personal.phone },
    { label: resume.personal.email, url: `mailto:${resume.personal.email}` },
    { label: "LinkedIn", url: resume.personal.linkedin },
    { label: "GitHub", url: resume.personal.github },
    { label: "Portfolio", url: resume.personal.portfolio },
  ];
  const separator = "  |  ";
  let headerFontSize = 10;
  const measureTotalWidth = (fontSize) => {
    doc.font(FONT_REGULAR).fontSize(fontSize);
    const sepW = doc.widthOfString(separator);
    return headerItems.reduce(
      (sum, item, idx) =>
        sum + doc.widthOfString(item.label) + (idx < headerItems.length - 1 ? sepW : 0),
      0
    );
  };
  while (headerFontSize > 8 && measureTotalWidth(headerFontSize) > PAGE_WIDTH) {
    headerFontSize -= 0.5;
  }

  doc.font(FONT_REGULAR).fontSize(headerFontSize).fillColor(COLOR_TEXT);
  const sepWidth = doc.widthOfString(separator);
  const totalHeaderWidth = measureTotalWidth(headerFontSize);
  let currentX = LEFT_MARGIN + (PAGE_WIDTH - totalHeaderWidth) / 2;
  const lineY = doc.y;
  const lineHeight = doc.currentLineHeight();

  headerItems.forEach((item, idx) => {
    const labelWidth = doc.widthOfString(item.label);
    const isLink = Boolean(item.url);
    doc.text(item.label, currentX, lineY, {
      width: labelWidth + 1,
      lineBreak: false,
      underline: isLink && item.label !== resume.personal.email,
    });
    if (isLink) {
      doc.link(currentX, lineY, labelWidth, lineHeight, item.url);
    }
    currentX += labelWidth;

    if (idx < headerItems.length - 1) {
      doc.text(separator, currentX, lineY, {
        width: sepWidth + 1,
        lineBreak: false,
        underline: false,
      });
      currentX += sepWidth;
    }
  });

  doc.x = LEFT_MARGIN;
  doc.y = lineY + lineHeight;
  doc.moveDown(0.3);
}

function renderSectionTitle(title) {
  checkPageBreak(45);

  doc
    .font(FONT_BOLD)
    .fontSize(12)
    .fillColor(COLOR_TEXT)
    .text(title.toUpperCase(), LEFT_MARGIN, doc.y, { width: PAGE_WIDTH });

  doc.moveDown(0.06);
  doc
    .strokeColor("#000000")
    .lineWidth(0.75)
    .moveTo(LEFT_MARGIN, doc.y)
    .lineTo(RIGHT_MARGIN, doc.y)
    .stroke();

  doc.moveDown(0.22);
}

function checkPageBreak(requiredSpace = 40) {
  if (doc.y + requiredSpace > doc.page.height - PAGE_MARGIN) {
    doc.addPage();
  }
}

function renderEntryHeader(heading, timeline, subtitle) {
  const startY = doc.y;
  doc
    .font(FONT_BOLD)
    .fontSize(11)
    .fillColor(COLOR_TEXT)
    .text(heading, LEFT_MARGIN, startY, { width: timeline ? PAGE_WIDTH - 135 : PAGE_WIDTH });
  const leftEndY = doc.y;

  if (timeline) {
    doc
      .font(FONT_REGULAR)
      .fontSize(10.5)
      .fillColor(COLOR_TEXT)
      .text(timeline, LEFT_MARGIN, startY, { align: "right", width: PAGE_WIDTH });
  }
  doc.y = Math.max(leftEndY, doc.y);

  if (subtitle) {
    doc
      .font(FONT_REGULAR)
      .fontSize(10.5)
      .fillColor(COLOR_TEXT)
      .text(subtitle, LEFT_MARGIN, doc.y, { width: PAGE_WIDTH });
  }

  doc.moveDown(0.1);
}

function renderBullets(bullets, technologies) {
  bullets.forEach((bulletText) => {
    checkPageBreak(18);
    doc
      .font(FONT_REGULAR)
      .fontSize(11)
      .fillColor(COLOR_TEXT)
      .text(`• ${bulletText}`, LEFT_MARGIN + 10, doc.y, {
        width: PAGE_WIDTH - 10,
        lineGap: 0.6,
      });
  });

  if (technologies) {
    checkPageBreak(16);
    doc
      .font(FONT_BOLD)
      .fontSize(10.5)
      .fillColor(COLOR_TEXT)
      .text("Technologies: ", LEFT_MARGIN + 10, doc.y, {
        continued: true,
        width: PAGE_WIDTH - 10,
      })
      .font(FONT_REGULAR)
      .text(technologies);
  }
}

function renderSummary() {
  renderSectionTitle("Professional Summary");
  doc
    .font(FONT_REGULAR)
    .fontSize(11)
    .fillColor(COLOR_TEXT)
    .text(resume.summary, LEFT_MARGIN, doc.y, {
      align: "left",
      width: PAGE_WIDTH,
      lineGap: 0.8,
    });

  doc.moveDown(0.32);
}

function renderImpact() {
  renderSectionTitle("Impact");
  renderBullets(resume.impact);
  doc.moveDown(0.32);
}

function renderSkills() {
  renderSectionTitle("Technical Skills");

  resume.skills.forEach((skill) => {
    checkPageBreak(16);
    doc
      .font(FONT_BOLD)
      .fontSize(11)
      .fillColor(COLOR_TEXT)
      .text(`${skill.title}: `, LEFT_MARGIN, doc.y, { continued: true, width: PAGE_WIDTH })
      .font(FONT_REGULAR)
      .text(skill.value);
  });

  doc.moveDown(0.32);
}

function renderExperience() {
  renderSectionTitle("Professional Experience");

  resume.experience.forEach((job, index) => {
    checkPageBreak(85);
    renderEntryHeader(`${job.role} | ${job.company}`, job.timeline, job.location);
    renderBullets(job.bullets, job.technologies);
    doc.moveDown(index === resume.experience.length - 1 ? 0.32 : 0.25);
  });
}

function renderProjects() {
  renderSectionTitle("Featured Projects");

  resume.projects.forEach((proj, index) => {
    checkPageBreak(70);

    const startY = doc.y;
    const heading = `${proj.name} | ${proj.role}`;
    if (proj.url && proj.urlLabel) {
      doc.font(FONT_REGULAR).fontSize(10);
      const urlWidth = doc.widthOfString(proj.urlLabel);
      const urlX = RIGHT_MARGIN - urlWidth;
      const lineH = doc.currentLineHeight();

      doc
        .font(FONT_BOLD)
        .fontSize(11)
        .fillColor(COLOR_TEXT)
        .text(heading, LEFT_MARGIN, startY, { width: PAGE_WIDTH - urlWidth - 12 });
      const leftEndY = doc.y;

      doc
        .font(FONT_REGULAR)
        .fontSize(10)
        .fillColor(COLOR_TEXT)
        .text(proj.urlLabel, urlX, startY, {
          width: urlWidth + 1,
          lineBreak: false,
          underline: true,
        });
      doc.link(urlX, startY, urlWidth, lineH, proj.url);
      doc.x = LEFT_MARGIN;
      doc.y = Math.max(leftEndY, startY + lineH);
    } else {
      renderEntryHeader(heading);
    }

    doc.moveDown(0.08);
    doc
      .font(FONT_REGULAR)
      .fontSize(11)
      .fillColor(COLOR_TEXT)
      .text(`• ${proj.bullet}`, LEFT_MARGIN + 10, doc.y, {
        width: PAGE_WIDTH - 10,
        lineGap: 0.6,
      });

    doc
      .font(FONT_BOLD)
      .fontSize(10.5)
      .fillColor(COLOR_TEXT)
      .text("Stack: ", LEFT_MARGIN + 10, doc.y, {
        continued: true,
        width: PAGE_WIDTH - 10,
      })
      .font(FONT_REGULAR)
      .text(proj.stack);

    doc.moveDown(index === resume.projects.length - 1 ? 0.32 : 0.22);
  });
}

function renderEducation() {
  renderSectionTitle("Education");

  resume.education.forEach((edu, index) => {
    checkPageBreak(35);
    renderEntryHeader(edu.school, edu.timeline, `${edu.degree} | ${edu.location}`);
    doc.moveDown(index === resume.education.length - 1 ? 0.28 : 0.2);
  });
}

function renderCertifications() {
  renderSectionTitle("Certifications & Technical Training");

  resume.certifications.forEach((cert) => {
    checkPageBreak(16);
    doc
      .font(FONT_REGULAR)
      .fontSize(11)
      .fillColor(COLOR_TEXT)
      .text(`• ${cert}`, LEFT_MARGIN + 10, doc.y, { width: PAGE_WIDTH - 10, lineGap: 0.6 });
  });
}

// ------------------------------------------------------------
// BUILD PDF
// ------------------------------------------------------------
renderHeader();
renderSummary();
renderImpact();
renderSkills();
renderExperience();
renderProjects();
renderEducation();
renderCertifications();

doc.end();

output.on("finish", () => {
  console.log("=======================================");
  console.log(" ATS-Compliant Resume PDF generated!");
  console.log(` Location: ${outputPath}`);
  console.log("=======================================");
});