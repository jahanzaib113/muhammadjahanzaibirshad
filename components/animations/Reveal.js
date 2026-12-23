"use client";

import { Fragment } from "react";
import { m } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

/** Scroll-triggered reveal. Respects prefers-reduced-motion via MotionConfig. */
export function Reveal({ children, delay = 0, y = 24, as = "div", className, ...rest }) {
  const M = m[as] || m.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, delay, ease }}
      {...rest}
    >
      {children}
    </M>
  );
}

/** Word-by-word masked text reveal for headings. */
export function TextReveal({ text, as = "h2", className, delay = 0, immediate = false }) {
  const M = m[as] || m.h2;
  const words = text.split(" ");
  const trigger = immediate
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } };
  return (
    <M
      className={className}
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="word-mask" aria-hidden="true">
            <m.span
              className="word"
              variants={{
                hidden: { y: "110%", opacity: 0 },
                show: { y: "0%", opacity: 1, transition: { duration: 0.9, ease } },
              }}
            >
              {w}
            </m.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </M>
  );
}

export function SectionHeading({ kicker, title, intro, align = "left" }) {
  return (
    <header className={`section-head section-head--${align}`}>
      {kicker && (
        <Reveal as="p" className="section-head__kicker" y={12}>
          {kicker}
        </Reveal>
      )}
      <TextReveal text={title} className="section-head__title" />
      {intro && (
        <Reveal as="p" className="section-head__intro" delay={0.15}>
          {intro}
        </Reveal>
      )}
    </header>
  );
}
