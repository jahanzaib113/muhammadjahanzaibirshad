"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LuMaximize2 } from "react-icons/lu";
import ProjectLinks from "@/components/ui/ProjectLinks";
import { projects } from "@/config/projects";
import { Reveal, SectionHeading } from "@/components/animations/Reveal";
import { useTilt } from "@/components/animations/useTilt";
import LikeButton from "@/components/ui/LikeButton";

// The lightbox code is only downloaded when a visitor opens a project.
const ProjectLightbox = dynamic(() => import("@/components/sections/ProjectLightbox"), { ssr: false });

function ProjectCard({ project, index, onOpen }) {
  const tilt = useTilt(6);
  return (
    <Reveal as="li" delay={(index % 2) * 0.07} className="pcard-wrap">
      <article className="pcard tilt" {...tilt}>
        <span className="pcard__border" aria-hidden="true" />
        <button
          type="button"
          className="pcard__media"
          onClick={onOpen}
          aria-label={`Open a larger preview of ${project.name}`}
        >
          <Image
            src={project.image}
            alt={`Screenshot of the ${project.name} website`}
            width={project.width}
            height={project.height}
            sizes="(max-width: 640px) 92vw, (max-width: 1240px) 48vw, 590px"
            className="pcard__img"
            loading="lazy"
          />
          <span className="pcard__zoom" aria-hidden="true">
            <LuMaximize2 /> Preview
          </span>
        </button>
        <div className="pcard__body">
          <div>
            <p className="pcard__cat">{project.category}</p>
            <h3 className="pcard__name">{project.name}</h3>
          </div>
          <div className="pcard__actions">
            <ProjectLinks project={project} />
            <LikeButton slug={project.slug} name={project.name} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(-1);
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeading
          kicker="Projects"
          title="Selected work"
          intro="Websites I've built. Select a screenshot to see it larger, or open the live site."
        />
        <ul className="pgrid">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} onOpen={() => setOpen(i)} />
          ))}
        </ul>
      </div>
      <AnimatePresence>
        {open > -1 && (
          <ProjectLightbox index={open} onChange={setOpen} onClose={() => setOpen(-1)} />
        )}
      </AnimatePresence>
    </section>
  );
}
