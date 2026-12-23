/**
 * ─────────────────────────────────────────────────────────────
 *  PERSONAL INFORMATION — edit everything about you here.
 *  Every section of the site reads from this file.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "MUHAMMAD JAHANZAIB IRSHAD",
  shortName: "Jahanzaib",
  logo: { text: "Jahanzaib", suffix: ".dev" },
  title: "Full Stack Developer",

  // Titles cycled by the typing animation in the hero
  rotatingTitles: [
    "Full Stack Developer",
    "Software Developer",
    "Web Application Developer",
  ],

  location: "Karachi, Pakistan",
  email: "mjahanzaibirshad11@gmail.com",
  phone: "03154890217",
  phoneInternational: "+92 315 4890217",
  whatsapp: "https://wa.me/923154890217",
  github: "https://github.com/jahanzaib113",
  linkedin: "https://www.linkedin.com/in/muhammad-jahanzaib-3a84503ab/",

  availability: "Available for Remote Opportunities and Freelance Projects",
  availabilityShort: "Available for Remote Work",

  goal:
    "I am looking for international remote software developer opportunities, freelance projects, and collaborations with global companies.",

  heroIntro:
    "I build modern, responsive web applications — clean interfaces on the front, reliable APIs and databases behind them. Open to international remote roles, freelance projects and collaborations with global teams.",

  about: [
    "I'm MUHAMMAD JAHANZAIB IRSHAD, a Full Stack Developer from Karachi, Pakistan. I enjoy building modern, responsive and functional web applications with clean user interfaces and reliable backend systems.",
    "My interests include frontend engineering, backend development, database integration and creating modern web experiences.",
    "I'm interested in collaborating with international teams and exploring remote software development opportunities.",
  ],

  // Profile photographs (in /public/images)
  images: {
    heroCutout: "/images/profile-cutout.webp", // background removed, used in the hero
    portrait: "/images/profile.webp", // original photo, used in About
  },

  // Resume PDF in /public/resume (replace the file to update it)
  resumePath: "/resume/muhammad-jahanzaib-resume.pdf",
  resumeFileName: "Muhammad-Jahanzaib-Resume.pdf",

  // Public URL once deployed (used for SEO / Open Graph). Update after deploying.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://muhammadjahanzaibirshad.vercel.app",

  // SEO
  seoName: "Muhammad Jahanzaib Irshad", // spelling used in search titles
  seoTitle: "Muhammad Jahanzaib Irshad | Full Stack Developer",
  description:
    "Muhammad Jahanzaib Irshad is a Full Stack Developer from Karachi, Pakistan, building modern web applications and exploring international remote software development opportunities.",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

/**
 * EDUCATION — shown in the About section's "Education" tab.
 * ---------------------------------------------------------------
 * Only verified details are filled in. Empty fields ("") are hidden.
 * Fill in institution / board / year / result when you want them shown.
 */
export const education = [
  {
    title: "Intermediate (12th Class)",
    status: "Completed",
    country: "Pakistan",
    institution: "", // e.g. college name
    board: "", // e.g. BIEK Karachi
    year: "", // e.g. 2023
    result: "", // e.g. grade / percentage
  },
];

/**
 * EXPERIENCE / CERTIFICATIONS
 * ---------------------------------------------------------------
 * These are intentionally EMPTY — nothing has been invented.
 * Add real entries and they appear automatically on the timeline.
 * Entries with an empty title are hidden.
 *
 * Example entry (copy, uncomment, fill in):
 * {
 *   title: "Frontend Developer",          // job title / degree / certificate
 *   org: "Company or Institution",
 *   period: "2024 — Present",
 *   location: "Remote",
 *   description: "What you did / learned.",
 *   tags: ["React", "Next.js"],
 *   link: "",                              // optional (e.g. certificate URL)
 * },
 */
export const experience = [];
export const certifications = [];
