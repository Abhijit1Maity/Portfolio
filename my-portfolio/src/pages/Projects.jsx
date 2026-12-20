import { useState } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard.jsx";
import Footer from "../components/Footer.jsx";
import { Icon } from "../components/Icons.jsx";
import { projects } from "../data/profile.js";

const FILTERS = ["All", "Live", "In progress"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) => p.status?.toLowerCase() === filter.toLowerCase());

  return (
    <section className="page-section">
      <Link to="/" className="back-link small muted">
        <Icon name="arrowLeft" size={14} />
        <span>Back home</span>
      </Link>
      <div className="page-header">
        <h1 className="page-title">
          Selected <em className="serif-italic">Projects</em>
        </h1>
        <p className="muted lead">
          Experiments, tools, and full-stack builds I&apos;ve designed and shipped.
        </p>
      </div>

      <div className="filter-bar" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => {
          const count =
            f === "All"
              ? projects.length
              : projects.filter((p) => p.status?.toLowerCase() === f.toLowerCase()).length;
          return (
            <button
              key={f}
              type="button"
              className={`filter-pill ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              <span>{f}</span>
              <span className="filter-count mono">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="stack">
        {visible.length ? (
          visible.map((p) => <ProjectCard key={p.slug} project={p} />)
        ) : (
          <p className="muted">No projects match this filter yet.</p>
        )}
      </div>

      <Footer />
    </section>
  );
}
