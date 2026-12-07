# Adeyemi Olusola — Software Engineering Portfolio & ATS Resume

Personal engineering portfolio and automated ATS-compliant CV generator built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **MDX**, and **PDFKit**.

- **Live Portfolio:** [adeyemidev.vercel.app](https://adeyemidev.vercel.app)
- **GitHub:** [github.com/emarkees](https://github.com/emarkees)
- **LinkedIn:** [linkedin.com/in/eadeyemi](https://linkedin.com/in/eadeyemi)

## Features

- **Portfolio & Career Profile:** Single-source profile, measurable impact highlights, skills, experience timeline, education, and earned certifications configured in `src/config/site-data.ts`.
- **MDX Project Case Studies:** Technical case studies stored in `content/projects/` with custom interactive components (`ResultsGrid`, `TechStack`, `FlowmartArchitecture`) and static route generation via `/projects/[slug]`.
- **ATS-Compliant PDF Resume Generator:** `generate_resume.js` builds `public/Adeyemi_Olusola_Resume.pdf` (US Letter, 11pt Helvetica body text, single-column layout, clickable profile hyperlinks) automatically during `prebuild` or standalone execution.
- **Static Export & CI/CD:** Configured with `output: 'export'` in `next.config.ts` and deployed to GitHub Pages via `.github/workflows/deploy.yml`.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Static Export), React 19, TypeScript
- **Styling & UI:** Tailwind CSS v4, Framer Motion, Lucide Icons
- **Content & PDF:** `next-mdx-remote`, `gray-matter`, `pdfkit`
- **Tooling:** ESLint 9, TypeScript 5, GitHub Actions

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages build & deployment workflow
├── content/projects/              # MDX engineering case studies
├── public/
│   └── Adeyemi_Olusola_Resume.pdf # Generated ATS-compliant PDF resume
├── src/
│   ├── app/                       # App Router pages (Home, /projects, /projects/[slug])
│   ├── components/                # Layout, UI, contact form, and MDX components
│   ├── config/site-data.ts        # Portfolio profile, impact highlights, and timeline data
│   └── lib/mdx.ts                 # MDX loader and frontmatter parser
├── generate_resume.js             # PDFKit ATS resume generator
└── next.config.ts                 # Static export configuration
```

## Local Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Regenerate the ATS Resume PDF

```bash
node generate_resume.js
```

This outputs an updated `public/Adeyemi_Olusola_Resume.pdf` (also executed automatically via the `prebuild` script before `npm run build`).

### Build & Quality Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```
