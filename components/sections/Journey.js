"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { LuBriefcase, LuAward, LuArrowUpRight } from "react-icons/lu";
import { experience, certifications, site } from "@/config/site";
import { projects } from "@/config/projects";
import { Reveal, SectionHeading } from "@/components/animations/Reveal";

const valid = (list) => list.filter((e) => e && e.title && e.title.trim());

function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((e, i) => (
        <Reveal as="li" key={`${e.title}-${i}`} className="timeline__item" delay={i * 0.06}>
          <span className="timeline__dot" aria-hidden="true" />
          <div className="timeline__card glass">
            <div className="timeline__top">
              <h4>{e.title}</h4>
              {e.period && <span className="timeline__period">{e.period}</span>}
            </div>
            {(e.org || e.location) && (
              <p className="timeline__org">
                {e.org}
                {e.org && e.location ? ", " : ""}
                {e.location}
              </p>
            )}
            {e.description && <p className="timeline__desc">{e.description}</p>}
            {e.tags?.length > 0 && (
              <ul className="tags">{e.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            )}
            {e.link && (
              <a className="btn btn--text" href={e.link} target="_blank" rel="noopener noreferrer">
                View credential <LuArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/** Shown while no experience / certifications are configured (education lives in About). Only verified facts. */
function CurrentJourney() {
  const steps = [
    {
      title: "Now",
      body: site.availability + ".",
      extra: <a href="#contact" className="btn btn--text">Start a conversation <LuArrowUpRight aria-hidden="true" /></a>,
    },
    {
      title: "Recent builds",
      body: projects.map((p) => p.name).join(" and ") + ".",
      extra: <a href="#projects" className="btn btn--text">See the projects <LuArrowUpRight aria-hidden="true" /></a>,
    },
    {
      title: "Focus",
      body: "Full stack web development with React, Next.js, Node.js, Express and MongoDB / SQL databases.",
    },
    {
      title: "Goal",
      body: site.goal,
    },
  ];
  return (
    <ol className="journey">
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} className="journey__step" delay={i * 0.07}>
          <h4>{s.title}</h4>
          <p>{s.body}</p>
          {s.extra}
        </Reveal>
      ))}
    </ol>
  );
}

export default function Journey() {
  const tabs = [
    { key: "work", label: "Work experience", icon: LuBriefcase, items: valid(experience) },
    { key: "cert", label: "Certifications", icon: LuAward, items: valid(certifications) },
  ].filter((t) => t.items.length > 0);

  const [active, setActive] = useState(tabs[0]?.key);
  const current = tabs.find((t) => t.key === active);

  return (
    <section id="experience" className="section journey-section">
      <div className="container">
        <SectionHeading kicker="Experience" title="Professional journey" />

        {tabs.length === 0 ? (
          <CurrentJourney />
        ) : (
          <>
            {tabs.length > 1 && (
              <div className="tabs" role="tablist" aria-label="Experience categories">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    role="tab"
                    type="button"
                    aria-selected={active === t.key}
                    className={`tab ${active === t.key ? "is-active" : ""}`}
                    onClick={() => setActive(t.key)}
                  >
                    {active === t.key && <m.span layoutId="tab-pill" className="tab__pill" />}
                    <t.icon aria-hidden="true" />
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            )}
            <AnimatePresence mode="wait">
              <m.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {current && <Timeline items={current.items} />}
              </m.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </section>
  );
}
