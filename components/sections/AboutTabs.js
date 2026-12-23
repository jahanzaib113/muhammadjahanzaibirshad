"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { LuUser, LuCode, LuGraduationCap, LuMapPin, LuGlobe, LuMail, LuPhone } from "react-icons/lu";
import { site, education } from "@/config/site";
import { skillGroups } from "@/config/skills";
import { TechIcon } from "@/components/ui/Icons";

const tabs = [
  { id: "me", label: "About Me", icon: LuUser },
  { id: "skills", label: "Skills", icon: LuCode },
  { id: "education", label: "Education", icon: LuGraduationCap },
];

function AboutMe() {
  return (
    <>
      {site.about.map((p, i) => (
        <p className="about__p" key={i}>{p}</p>
      ))}
      <div className="facts">
        <div className="fact">
          <LuMapPin aria-hidden="true" />
          <div>
            <span>Based in</span>
            <strong>{site.location}</strong>
          </div>
        </div>
        <div className="fact">
          <LuGlobe aria-hidden="true" />
          <div>
            <span>Availability</span>
            <strong>Remote roles &amp; freelance</strong>
          </div>
        </div>
        <div className="fact">
          <LuMail aria-hidden="true" />
          <div>
            <span>Email</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
        <div className="fact">
          <LuPhone aria-hidden="true" />
          <div>
            <span>Phone / WhatsApp</span>
            <a href={`tel:${site.phoneInternational.replace(/\s/g, "")}`}>{site.phone}</a>
          </div>
        </div>
      </div>
    </>
  );
}

const R = 30;
const C = 2 * Math.PI * R;

/** Small circle: brand logo inside, partial brand-coloured arc, name below. No numbers. */
function MiniRing({ skill, index, show }) {
  const fill = Math.min(Math.max(skill.fill ?? 50, 0), 100);
  return (
    <li className={`mring ${show ? "is-in" : ""}`} style={{ "--brand": skill.color, "--d": `${index * 45}ms` }}>
      <span className="mring__dial">
        <svg className="mring__svg" viewBox="0 0 72 72" aria-hidden="true">
          <circle className="mring__track" cx="36" cy="36" r={R} />
          <circle
            className="mring__bar"
            cx="36"
            cy="36"
            r={R}
            strokeDasharray={C}
            style={{ "--off": C, "--to": C * (1 - fill / 100) }}
          />
        </svg>
        <TechIcon name={skill.icon} className="mring__icon" />
      </span>
      <span className="mring__name">{skill.name}</span>
    </li>
  );
}

function SkillsTab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setShow(true)));
    return () => cancelAnimationFrame(id);
  }, []);
  let n = 0;
  return (
    <div className="mini-skills">
      {skillGroups.map((g) => (
        <div key={g.title} className={`mini-skills__group mini-skills__group--${g.title.toLowerCase()}`}>
          <h4>{g.title}</h4>
          <ul className="mring-list">
            {g.skills.map((s) => (
              <MiniRing key={s.name} skill={s} index={n++} show={show} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function EducationTab() {
  const rows = (e) =>
    [
      ["Status", e.status],
      ["Country", e.country],
      ["Institution", e.institution],
      ["Board", e.board],
      ["Year", e.year],
      ["Result", e.result],
    ].filter(([, v]) => v && String(v).trim());

  const list = education.filter((e) => e.title && e.title.trim());
  if (!list.length) return <p className="about__p">Education details will be added soon.</p>;

  return (
    <ul className="edu">
      {list.map((e) => (
        <li key={e.title} className="edu__card">
          <span className="edu__icon"><LuGraduationCap aria-hidden="true" /></span>
          <div>
            <h4 className="edu__title">{e.title}</h4>
            <dl className="edu__meta">
              {rows(e).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd className={k === "Status" ? "edu__status" : undefined}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </li>
      ))}
    </ul>
  );
}

const panels = { me: AboutMe, skills: SkillsTab, education: EducationTab };

export default function AboutTabs() {
  const [active, setActive] = useState("me");
  const refs = useRef({});
  const Panel = panels[active];

  // Arrow keys move between tabs (WAI-ARIA tabs pattern)
  const onKey = (e) => {
    const i = tabs.findIndex((t) => t.id === active);
    let n = null;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = tabs.length - 1;
    if (n === null) return;
    e.preventDefault();
    setActive(tabs[n].id);
    refs.current[tabs[n].id]?.focus();
  };

  return (
    <div className="atabs">
      <div className="atabs__list" role="tablist" aria-label="About" onKeyDown={onKey}>
        {tabs.map((t) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              ref={(el) => (refs.current[t.id] = el)}
              id={`atab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`apanel-${t.id}`}
              tabIndex={on ? 0 : -1}
              className={`atab ${on ? "is-active" : ""}`}
              onClick={() => setActive(t.id)}
            >
              {on && (
                <m.span
                  layoutId="about-tab-pill"
                  className="atab__pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <t.icon aria-hidden="true" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      <div className="atabs__panels">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={active}
            id={`apanel-${active}`}
            role="tabpanel"
            aria-labelledby={`atab-${active}`}
            className="atabs__panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Panel />
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
