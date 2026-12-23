import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Journey from "@/components/sections/Journey";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import { ScrollProgress } from "@/components/effects/Effects";
import ClientEffects from "@/components/effects/ClientEffects";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <div className="bg" aria-hidden="true">
        <div className="bg__grid" />
        <div className="bg__glow bg__glow--a" />
        <div className="bg__glow bg__glow--b" />
        <div className="bg__noise" />
      </div>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Journey />
        <Services />
        <Contact />
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
