import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import Overview from "../components/Overview.jsx";
import Skills from "../components/Skills.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import GithubHeatmap from "../components/GithubHeatmap.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import useReveal from "../hooks/useReveal.js";
import { Icon } from "../components/Icons.jsx";
import { projects } from "../data/profile.js";

export default function Home({ scene, onSelectScene, onOpenPalette, onCopyEmail }) {
  const [projRef, projVisible] = useReveal();

  return (
    <>
      <Hero scene={scene} onSelectScene={onSelectScene} onOpenPalette={onOpenPalette} />
      <Overview onCopyEmail={onCopyEmail} />
      <Skills />

      <section ref={projRef} className={`reveal ${projVisible ? "in" : ""}`}>
        <div className="section-head">
          <h2>
            <span className="section-index mono">03</span>
            Featured Projects
          </h2>
          <Link to="/projects" className="section-link small">
            <span>View all ({projects.length})</span>
            <Icon name="arrowRight" size={14} />
          </Link>
        </div>
        <div className="stack">
          {projects.slice(0, 2).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <GithubHeatmap />
      <Contact onCopyEmail={onCopyEmail} />
      <Footer />
    </>
  );
}
