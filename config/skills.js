/**
 * ─────────────────────────────────────────────────────────────
 *  SKILLS — used by the Skills section rings and the About "Skills" tab.
 * ─────────────────────────────────────────────────────────────
 *
 *  No proficiency percentages are shown anywhere.
 *  fill   how much of the small ring in About → Skills is coloured (0–100).
 *         Shown only as an arc, never as a number. Current limits chosen
 *         by you: 35 minimum, frontend/tools max 75, backend/databases max 60.
 *  icon   key from components/ui/Icons.js (official brand logos)
 *  color  the technology's official brand colour. Logos that are
 *         officially black (Next.js, Express, Vercel, GitHub, shadcn/ui)
 *         use white so they stay visible on the dark background.
 */

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: "react", color: "#61dafb", fill: 70 },
      { name: "Next.js", icon: "nextjs", color: "#ffffff", fill: 55 },
      { name: "JavaScript", icon: "javascript", color: "#f7df1e", fill: 70 },
      { name: "TypeScript", icon: "typescript", color: "#3178c6", fill: 45 },
      { name: "HTML", icon: "html", color: "#e34f26", fill: 75 },
      { name: "CSS", icon: "css", color: "#1572b6", fill: 75 },
      { name: "Tailwind CSS", icon: "tailwind", color: "#06b6d4", fill: 65 },
      { name: "Bootstrap", icon: "bootstrap", color: "#7952b3", fill: 60 },
      { name: "Styled Components", icon: "styled", color: "#db7093", fill: 45 },
      { name: "shadcn/ui", icon: "shadcn", color: "#ffffff", fill: 40 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: "node", color: "#5fa04e", fill: 55 },
      { name: "Express.js", icon: "express", color: "#ffffff", fill: 50 },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", icon: "mongodb", color: "#47a248", fill: 55 },
      { name: "MySQL", icon: "mysql", color: "#4479a1", fill: 40 },
      { name: "PostgreSQL", icon: "postgresql", color: "#4169e1", fill: 35 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: "git", color: "#f05032", fill: 65 },
      { name: "GitHub", icon: "github", color: "#ffffff", fill: 70 },
      { name: "Vercel", icon: "vercel", color: "#ffffff", fill: 60 },
    ],
  },
];

export const allSkills = skillGroups.flatMap((g) => g.skills);

/** Brand colour lookup by icon key (used by the hero's floating logos). */
export const brandColor = Object.fromEntries(allSkills.map((s) => [s.icon, s.color]));
