"use client";

import { services } from "@/config/services";
import { Reveal, SectionHeading } from "@/components/animations/Reveal";
import { serviceIcons } from "@/components/ui/Icons";
import { useTilt } from "@/components/animations/useTilt";

function ServiceCard({ s, i }) {
  const Icon = serviceIcons[s.icon];
  const tilt = useTilt(5);
  return (
    <Reveal delay={(i % 3) * 0.06} className={`service-wrap ${i === 0 ? "service-wrap--wide" : ""}`}>
      <article className="service tilt" {...tilt}>
        <span className="service__glow" aria-hidden="true" />
        <span className="service__icon">{Icon && <Icon aria-hidden="true" />}</span>
        <h3>{s.title}</h3>
        <p>{s.description}</p>
      </article>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <SectionHeading
          kicker="Services"
          title="How I can help"
          intro="Available for remote roles and freelance projects — from a single feature to a complete application."
        />
        <div className="services__grid">
          {services.map((s, i) => (
            <ServiceCard key={s.title} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
