"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import { LuX, LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { projects } from "@/config/projects";
import LikeButton from "@/components/ui/LikeButton";
import ProjectLinks from "@/components/ui/ProjectLinks";

export default function ProjectLightbox({ index, onChange, onClose }) {
  const project = projects[index];
  const total = projects.length;
  const prev = () => onChange((index - 1 + total) % total);
  const next = () => onChange((index + 1) % total);
  const touch = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      opener?.focus?.();
    };
  }, []);

  return (
    <m.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} preview`}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
        <div>
          <p className="pcard__cat">{project.category}</p>
          <h3 className="lightbox__title">{project.name}</h3>
        </div>
        <div className="lightbox__actions">
          <span className="lightbox__count">{index + 1} / {total}</span>
          <ProjectLinks project={project} />
          <LikeButton slug={project.slug} name={project.name} />
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Close preview">
            <LuX aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="lightbox__stage"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current == null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
          touch.current = null;
        }}
      >
        <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={(e) => (e.stopPropagation(), prev())} aria-label="Previous project">
          <LuChevronLeft aria-hidden="true" />
        </button>

        <AnimatePresence mode="popLayout" initial={false}>
          <m.figure
            key={project.slug}
            className="lightbox__figure"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={project.image}
              alt={`Screenshot of the ${project.name} website`}
              width={project.width}
              height={project.height}
              sizes="(max-width: 1400px) 94vw, 1366px"
              quality={90}
              className="lightbox__img"
              priority
            />
          </m.figure>
        </AnimatePresence>

        <button type="button" className="lightbox__nav lightbox__nav--next" onClick={(e) => (e.stopPropagation(), next())} aria-label="Next project">
          <LuChevronRight aria-hidden="true" />
        </button>
      </div>
    </m.div>
  );
}
