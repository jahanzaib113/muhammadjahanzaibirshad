"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { LuMapPin, LuEye, LuX } from "react-icons/lu";
import { site } from "@/config/site";
import { useTheme } from "@/components/ThemeProvider";
import { Reveal, SectionHeading } from "@/components/animations/Reveal";
import { useTilt } from "@/components/animations/useTilt";
import CvButton from "@/components/ui/CvButton";
import AboutTabs from "@/components/sections/AboutTabs";


function ResumePreview({ onClose }) {
  return (
    <m.div
      className="modal-backdrop"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <m.div
        className="modal modal--resume glass"
        role="dialog"
        aria-modal="true"
        aria-label="CV preview"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="modal__bar">
          <strong>CV preview</strong>
          <div className="modal__bar-actions">
            <CvButton className="btn btn--primary btn--sm" />
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close preview" autoFocus>
              <LuX aria-hidden="true" />
            </button>
          </div>
        </div>
        <iframe src={`${site.resumePath}#view=FitH`} title="CV preview" className="resume-frame" />
      </m.div>
    </m.div>
  );
}

export default function About() {
  const { cvAvailable } = useTheme();
  const [preview, setPreview] = useState(false);
  const tilt = useTilt(6);

  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <Reveal className="about__photo-wrap">
          <div className="about__photo tilt" {...tilt}>
            <Image
              src={site.images.portrait}
              alt={`${site.seoName}, Full Stack Developer, in a black suit`}
              width={290}
              height={401}
              sizes="(max-width: 900px) 70vw, 340px"
              className="about__img"
            />
            <span className="about__photo-shine" aria-hidden="true" />
          </div>
          <div className="about__loc glass">
            <LuMapPin aria-hidden="true" />
            <span>{site.location}</span>
          </div>
        </Reveal>

        <div className="about__body">
          <SectionHeading kicker="About me" title="Building for the web, end to end" />
          <AboutTabs />

          <Reveal className="about__ctas" delay={0.2}>
            <a href="#contact" className="btn btn--primary">Contact me</a>
            <CvButton className="btn btn--ghost" />
            {cvAvailable && (
              <button type="button" className="btn btn--text" onClick={() => setPreview(true)}>
                <LuEye aria-hidden="true" /> Preview CV
              </button>
            )}
          </Reveal>
        </div>
      </div>

      <AnimatePresence>{preview && <ResumePreview onClose={() => setPreview(false)} />}</AnimatePresence>
    </section>
  );
}
