import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { LuMail } from "react-icons/lu";
import { navLinks, site } from "@/config/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="logo">
            <span className="logo__mark" aria-hidden="true">J</span>
            <span className="logo__text">
              {site.logo.text}
              <em>{site.logo.suffix}</em>
            </span>
          </a>
          <p>{site.title}, {site.location}. {site.availability}.</p>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`}>{l.label}</a>
          ))}
        </nav>
        <div className="footer__social">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          <a href={`mailto:${site.email}`} aria-label="Email"><LuMail /></a>
        </div>
      </div>
      <div className="container footer__base">
        <span>© {year} {site.name}</span>
        <span>Built with Next.js</span>
      </div>
    </footer>
  );
}
