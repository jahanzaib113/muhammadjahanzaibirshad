"use client";

import Image from "next/image";
import { m, useMotionValue, useSpring, useTransform } from "framer-motion";
import { LuArrowDownRight, LuMapPin } from "react-icons/lu";
import { site } from "@/config/site";
import { projects } from "@/config/projects";
import { allSkills, brandColor } from "@/config/skills";
import { useTheme } from "@/components/ThemeProvider";
import Typewriter from "@/components/animations/Typewriter";
import CvButton from "@/components/ui/CvButton";
import { TechIcon } from "@/components/ui/Icons";

const ease = [0.22, 1, 0.36, 1];

// Floating technology chips: position (%), parallax depth, float delay
const chips = [
  { icon: "react", label: "React", x: 6, y: 22, depth: 26, d: 0 },
  { icon: "nextjs", label: "Next.js", x: 84, y: 14, depth: 18, d: 1.2 },
  { icon: "node", label: "Node.js", x: 2, y: 64, depth: 34, d: 0.6 },
  { icon: "mongodb", label: "MongoDB", x: 88, y: 60, depth: 22, d: 1.8 },
  { icon: "typescript", label: "TypeScript", x: 76, y: 86, depth: 30, d: 2.4 },
  { icon: "express", label: "Express.js", x: 14, y: 4, depth: 20, d: 3.0 },
];

function Chip({ chip, mx, my }) {
  const x = useTransform(mx, (v) => v * chip.depth);
  const y = useTransform(my, (v) => v * chip.depth);
  return (
    <m.div
      className={`chip glass chip--${chip.icon}`}
      style={{
        left: `${chip.x}%`,
        top: `${chip.y}%`,
        x,
        y,
        "--float-delay": `${chip.d}s`,
        "--brand": brandColor[chip.icon] || "#fff",
      }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.15 + chip.d * 0.15, duration: 0.6, ease }}
      title={chip.label}
    >
      <TechIcon name={chip.icon} />
      <span className="sr-only">{chip.label}</span>
    </m.div>
  );
}

export default function Hero() {
  const { cycleLamp, lampOn } = useTheme();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });
  const rotY = useTransform(sx, (v) => v * 10);
  const rotX = useTransform(sy, (v) => v * -8);
  const beamX = useTransform(sx, (v) => v * 14);

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const stats = [
    { value: projects.length, label: projects.length === 1 ? "featured project" : "featured projects" },
    { value: allSkills.length, label: "technologies in my toolkit" },
  ];

  const nameLines = site.name.split(" ");

  return (
    <section id="home" className="hero">
      <div className="hero__grid container">
        <div className="hero__copy">
          <p
            className="badge enter"
            style={{ "--d": "0.03s" }}
          >
            <span className="badge__dot" aria-hidden="true" />
            {site.availabilityShort}
          </p>

          <h1 className="hero__title">
            <span
              className="hero__hi enter"
              style={{ "--d": "0.09s" }}
            >
              Hi, I&apos;m
            </span>
            {nameLines.map((line, i) => (
              <span className="word-mask hero__name-line" key={i}>
                <span
                  className="hero__name enter-up"
                  style={{ "--d": `${0.12 + i * 0.1}s` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="hero__role enter"
            style={{ "--d": "0.39s" }}
          >
            <Typewriter words={site.rotatingTitles} />
          </p>

          <p
            className="hero__intro enter"
            style={{ "--d": "0.45s" }}
          >
            {site.heroIntro}
          </p>

          <div
            className="hero__ctas enter"
            style={{ "--d": "0.54s" }}
          >
            <a href="#projects" className="btn btn--primary btn--lg">
              View My Projects
              <LuArrowDownRight aria-hidden="true" />
            </a>
            <CvButton className="btn btn--ghost btn--lg" />
          </div>

          <dl
            className="hero__stats enter"
            style={{ "--d": "0.66s" }}
          >
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </dd>
              </div>
            ))}
            <div className="stat">
              <dt className="sr-only">Location</dt>
              <dd>
                <LuMapPin aria-hidden="true" />
                <span>{site.location}</span>
              </dd>
            </div>
          </dl>
        </div>

        <m.div
          className="stage enter-fade"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          {/* Studio light — click it (or the navbar lamp) to change the colour */}
          <m.button
            type="button"
            className="fixture"
            onClick={cycleLamp}
            style={{ x: beamX }}
            aria-label={lampOn ? "Studio light: click to change colour" : "Studio light is off: click to turn it on"}
            whileTap={{ scale: 0.92 }}
          >
            <span className="fixture__cord" />
            <span className="fixture__shade" />
            <span className="fixture__bulb" />
          </m.button>
          <m.div className="spot" style={{ x: beamX }} aria-hidden="true">
            <span className="spot__beam" />
            <span className="spot__core" />
          </m.div>

          <div className="halo" aria-hidden="true">
            <span className="halo__ring" />
            <span className="halo__ring halo__ring--2" />
          </div>
          <span className="floor" aria-hidden="true" />

          <m.div className="portrait" style={{ rotateX: rotX, rotateY: rotY }}>
            <div className="portrait__float">
              <Image
                src={site.images.heroCutout}
                alt={`Portrait of ${site.name}`}
                width={290}
                height={401}
                priority
                sizes="(max-width: 768px) 260px, 360px"
                className="portrait__img"
              />
              <span className="portrait__rim" aria-hidden="true" />
            </div>
          </m.div>

          {chips.map((c) => (
            <Chip key={c.icon} chip={c} mx={sx} my={sy} />
          ))}

          <m.div
            className="float-card float-card--avail glass"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, duration: 0.7, ease }}
          >
            <span className="badge__dot" aria-hidden="true" />
            <div>
              <strong>Open to work</strong>
              <span>Remote &amp; freelance</span>
            </div>
          </m.div>

          <m.div
            className="float-card float-card--stack glass"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.57, duration: 0.7, ease }}
          >
            <strong>{site.title}</strong>
            <span>React · Next.js · Node.js</span>
          </m.div>
        </m.div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  );
}
