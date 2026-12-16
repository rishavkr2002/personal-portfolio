# Project Overview — Rishav Kumar Personal Portfolio

## Purpose
This portfolio presents Rishav Kumar's verified academic background, web development internships, technical skill set, featured full-stack projects, and downloadable resume in a fast, accessible, responsive single-page application.

## Tech Stack
- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 with CSS design tokens (`src/styles/tokens.css`)
- **Animations**: Framer Motion (`<MotionConfig reducedMotion="user">`)
- **Icons**: Lucide React

## Folder Structure
```text
Personal Portfolio/
├── public/
│   ├── assets/
│   │   ├── images/         # Portrait photo & Apna College Delta certificate PNG
│   │   ├── icons/          # Reserved for custom static icons
│   │   └── resume/         # Rishav_Kumar_Resume_2026.pdf
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
├── src/
│   ├── components/         # Navbar, Reveal, SectionHeading, Modals, BackToTop, NotFound
│   ├── data/               # Strongly typed data modules (easy to extend)
│   ├── hooks/              # useTheme, useActiveSection, useModalBehavior
│   ├── layouts/            # MainLayout with skip link & landmark structure
│   ├── sections/           # Hero, About, Skills, Experience, Projects, Education, Resume, Contact, Footer
│   ├── styles/             # CSS design tokens
│   ├── types/              # TypeScript interfaces
│   ├── utils/              # Contact form validation & mailto builder
│   ├── App.tsx
│   └── main.tsx
└── docs/                   # Project, Design System, and Deployment documentation
```

## Updating Content
- **Add a Project**: Append a new `ProjectItem` object to `src/data/projects.ts`.
- **Add Experience / Education / Skills**: Update `src/data/experience.ts`, `src/data/education.ts`, or `src/data/skills.ts`.
- **Update Resume**: Replace `public/assets/resume/Rishav_Kumar_Resume_2026.pdf` (keep filename or update `PROFILE_DATA.resumePath` in `src/data/profile.ts`).
