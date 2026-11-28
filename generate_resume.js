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
      "Full-Stack Software Engineer, React, Next.js, React Native, Expo, TypeScript, JavaScript, Go, Chi, Node.js, Laravel, PostgreSQL, Docker, AWS, CI/CD",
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
    phone: "+234 705 861 9121",
    location: "Lagos, Nigeria",
    linkedin: "https://linkedin.com/in/eadeyemi",
    github: "https://github.com/emarkees",
    portfolio: "https://adeyemidev.vercel.app",
  },
  summary:
    "Full-Stack Software Engineer with 4+ years of experience building and maintaining production web, mobile, and backend API systems. Focused on delivering reliable, revenue-generating software with React, Next.js, React Native, TypeScript, Go, Node.js, Laravel, PostgreSQL, and Docker.",
  skills: [
    { title: "Languages", value: "TypeScript, JavaScript, Go, Python, SQL" },
    { title: "Frontend & Mobile", value: "React, Next.js, React Native, Expo, Redux Toolkit, Tailwind CSS" },
    { title: "Backend & APIs", value: "Node.js, Express, Go (Chi, Gin), Laravel, RESTful APIs, Socket.IO" },
    { title: "Cloud & DevOps", value: "Docker, AWS, GitHub Actions, CI/CD, Linux, Git" },
    { title: "Databases", value: "PostgreSQL, MySQL, MongoDB, Redis" },
  ],
  experience: [
    {
      company: "EcoTrack Technologies",
      location: "Remote",
      role: "Full-Stack Developer",
      timeline: "Jul 2023 – Present",
      bullets: [
        "Engineered 4 production-ready applications and services (web, admin portal, mobile app, and billing service) in a Turborepo TypeScript monorepo to digitize municipal waste billing and fleet operations.",
        "Built mobile resident onboarding with LASRRA/NIN identity verification, OTP authentication gating, billing, profile management, and pickup scheduling in React Native (Expo).",
        "Architected Go (Chi) and PostgreSQL (pgx) backend services with JWT auth, Docker, and 14 relational migrations supporting RBAC, automated 70%/7.5%/22.5% billing split rules, and double-entry EcoToken ledgers.",
        "Standardized shared UI primitives and state workflows across Next.js, React, and Tailwind CSS to accelerate cross-platform feature delivery.",
      ],
      technologies: "Next.js, React Native, Expo, TypeScript, Go, Chi, PostgreSQL, Docker, Turborepo",
    },
    {
      company: "Microverse",
      location: "Remote",
      role: "Technical Mentor & Code Reviewer",
      timeline: "Apr 2023 – Present",
      bullets: [
        "Mentored 20+ international software engineers through structured technical code reviews, architecture guidance, and production debugging workflows.",
        "Proposed code organization and refactoring improvements across student projects that increased overall code quality and application performance by 20%.",
        "Enforced engineering standards across pull requests in JavaScript, React, Git workflows, and automated testing.",
      ],
      technologies: "JavaScript, React, Git, GitHub, Code Review",
    },
    {
      company: "BridgeCredit Limited",
      location: "Lagos, Nigeria",
      role: "Operational Risk Officer",
      timeline: "Apr 2020 – 2025",
      bullets: [
        "Audited loan reconciliation workflows and validated financial transactions across client accounts to protect ledger accuracy and operational compliance.",
        "Automated recurring reconciliation reporting using SQL, Excel, and Google Sheets, reducing manual discrepancy checks.",
        "Partnered directly with software engineering teams to triage, reproduce, and resolve operational platform defects.",
      ],
      technologies: "SQL, Excel, Google Sheets",
    },
    {
      company: "IGATE",
      location: "Lagos, Nigeria",
      role: "Frontend Developer",
      timeline: "Aug 2022 – Mar 2023",
      bullets: [
        "Delivered responsive production web applications using React, JavaScript, and Tailwind CSS while maintaining a 95% client satisfaction rate.",
        "Reduced bug resolution turnaround time by 20% by establishing systematic debugging workflows and collaborating closely with UI/UX and backend engineers.",
      ],
      technologies: "React, JavaScript, Tailwind CSS, REST APIs",
    },
  ],
  projects: [
    {
      name: "FlowMart",
      role: "Lead Full-Stack Engineer",
      subtitle: "6-Engineer Team | Commerce & Logistics PWA",
      timeline: "2025",
      bullets: [
        "Led architecture of a 3-in-1 commerce and last-mile delivery PWA (Buyer, Vendor, Rider modes) that earned 714+ hackathon votes at RCCG Kingdom Hack 3.0.",
        "Engineered real-time GPS rider tracking and order notifications with Socket.IO and Redis Pub/Sub achieving <5-second location sync.",
        "Integrated escrow-protected Paystack checkout and server-side webhook verification backed by PostgreSQL.",
      ],
      technologies: "React, TypeScript, Node.js, PostgreSQL, Socket.IO, Redis, Paystack, Docker",
    },
    {
      name: "Shomby Banqueting Hall",
      role: "Full-Stack Engineer",
      subtitle: "Production Client Platform — Manchester, UK (shombyhall.co.uk)",
      timeline: "2024",
      bullets: [
        "Built and shipped the production digital storefront and event reservation platform for a UK luxury banqueting venue to streamline client booking inquiries.",
        "Implemented responsive venue capacity and decor package flows alongside technical SEO optimizations for local search visibility.",
      ],
      technologies: "Next.js, TypeScript, Node.js, PostgreSQL, Tailwind CSS",
    },
    {
      name: "Precious Crown Foundation",
      role: "Full-Stack Developer",
      subtitle: "Production Client System — Nonprofit Donor Management",
      timeline: "2024",
      bullets: [
        "Built a production donor management platform with dedicated donor and administrative dashboards to automate fundraising operations.",
        "Integrated Flutterwave and Paystack recurring donation pipelines protected by Laravel Sanctum role-based API authentication.",
      ],
      technologies: "Laravel, React, PostgreSQL, Flutterwave, Paystack, REST APIs",
    },
  ],
  education: [
    {
      school: "Federal University of Agriculture, Abeokuta (FUNAAB)",
      degree: "Bachelor of Science (B.Sc.), Forestry and Wildlife Management",
      location: "Ogun State, Nigeria",
      timeline: "2014 – 2019",
    },
  ],
  certifications: [
    "AWS Certified Solutions Architect – Associate (In View)",
    "JavaScript Algorithms and Data Structures – freeCodeCamp",
    "Responsive Web Design – freeCodeCamp",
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

  const contactLine = `${resume.personal.location} | ${resume.personal.phone} | ${resume.personal.email}`;
  doc
    .font(FONT_REGULAR)
    .fontSize(10.5)
    .fillColor(COLOR_TEXT)
    .text(contactLine, LEFT_MARGIN, doc.y, { align: "center", width: PAGE_WIDTH });

  const linksLine = `LinkedIn: ${resume.personal.linkedin} | GitHub: ${resume.personal.github} | Portfolio: ${resume.personal.portfolio}`;
  doc
    .font(FONT_REGULAR)
    .fontSize(10)
    .fillColor(COLOR_TEXT)
    .text(linksLine, LEFT_MARGIN, doc.y, { align: "center", width: PAGE_WIDTH });

  doc.moveDown(0.5);
}

function renderSectionTitle(title) {
  checkPageBreak(55);

  doc
    .font(FONT_BOLD)
    .fontSize(12.5)
    .fillColor(COLOR_TEXT)
    .text(title.toUpperCase(), LEFT_MARGIN, doc.y, { width: PAGE_WIDTH });

  doc.moveDown(0.1);
  doc
    .strokeColor("#000000")
    .lineWidth(0.75)
    .moveTo(LEFT_MARGIN, doc.y)
    .lineTo(RIGHT_MARGIN, doc.y)
    .stroke();

  doc.moveDown(0.35);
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
    .text(heading, LEFT_MARGIN, startY, { width: PAGE_WIDTH - 135 });
  const leftEndY = doc.y;

  doc
    .font(FONT_REGULAR)
    .fontSize(10.5)
    .fillColor(COLOR_TEXT)
    .text(timeline, LEFT_MARGIN, startY, { align: "right", width: PAGE_WIDTH });
  doc.y = Math.max(leftEndY, doc.y);

  if (subtitle) {
    doc
      .font(FONT_REGULAR)
      .fontSize(10.5)
      .fillColor(COLOR_TEXT)
      .text(subtitle, LEFT_MARGIN, doc.y, { width: PAGE_WIDTH });
  }

  doc.moveDown(0.18);
}

function renderBullets(bullets, technologies) {
  bullets.forEach((bulletText) => {
    checkPageBreak(22);
    doc
      .font(FONT_REGULAR)
      .fontSize(11)
      .fillColor(COLOR_TEXT)
      .text(`• ${bulletText}`, LEFT_MARGIN + 10, doc.y, {
        width: PAGE_WIDTH - 10,
        lineGap: 1.5,
      });
  });

  if (technologies) {
    checkPageBreak(18);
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
      lineGap: 1.5,
    });

  doc.moveDown(0.55);
}

function renderSkills() {
  renderSectionTitle("Technical Skills");

  resume.skills.forEach((skill) => {
    checkPageBreak(18);
    doc
      .font(FONT_BOLD)
      .fontSize(11)
      .fillColor(COLOR_TEXT)
      .text(`${skill.title}: `, LEFT_MARGIN, doc.y, { continued: true, width: PAGE_WIDTH })
      .font(FONT_REGULAR)
      .text(skill.value);
  });

  doc.moveDown(0.55);
}

function renderExperience() {
  renderSectionTitle("Professional Experience");

  resume.experience.forEach((job, index) => {
    checkPageBreak(110);
    renderEntryHeader(`${job.role} | ${job.company}`, job.timeline, job.location);
    renderBullets(job.bullets, job.technologies);
    doc.moveDown(index === resume.experience.length - 1 ? 0.5 : 0.45);
  });
}

function renderProjects() {
  renderSectionTitle("Selected Production & Client Projects");

  resume.projects.forEach((proj, index) => {
    checkPageBreak(95);
    renderEntryHeader(`${proj.name} | ${proj.role}`, proj.timeline, proj.subtitle);
    renderBullets(proj.bullets, proj.technologies);
    doc.moveDown(index === resume.projects.length - 1 ? 0.5 : 0.45);
  });
}

function renderEducation() {
  renderSectionTitle("Education");

  resume.education.forEach((edu) => {
    checkPageBreak(45);
    renderEntryHeader(edu.school, edu.timeline, `${edu.degree} | ${edu.location}`);
    doc.moveDown(0.35);
  });
}

function renderCertifications() {
  renderSectionTitle("Certifications & Technical Training");

  resume.certifications.forEach((cert) => {
    checkPageBreak(18);
    doc
      .font(FONT_REGULAR)
      .fontSize(11)
      .fillColor(COLOR_TEXT)
      .text(`• ${cert}`, LEFT_MARGIN + 10, doc.y, { width: PAGE_WIDTH - 10, lineGap: 1.5 });
  });
}

// ------------------------------------------------------------
// BUILD PDF
// ------------------------------------------------------------
renderHeader();
renderSummary();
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