import { Link, useParams } from "react-router-dom";
import ProjectArt from "../components/ProjectArt.jsx";
import Footer from "../components/Footer.jsx";
import { Icon } from "../components/Icons.jsx";
import { projects } from "../data/profile.js";

export default function ProjectDetail() {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  const project = projects[idx];

  if (!project) {
    return (
      <section className="page-section">
        <p className="muted">That project does not exist.</p>
        <Link to="/projects" className="btn ghost">Back to projects</Link>
        <Footer />
      </section>
    );
  }

  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const isLive = project.status?.toLowerCase() === "live";

  return (
    <section className="page-section">
      <Link to="/projects" className="back-link small muted">
        <Icon name="arrowLeft" size={14} />
        <span>All projects</span>
      </Link>

      <div className="detail-head">
        <div className="detail-status-row">
          {project.status && (
            <span className={`badge ${isLive ? "badge-live" : "badge-wip"}`}>
              {isLive && <i className="badge-dot" aria-hidden="true" />}
              {project.status}
            </span>
          )}
          {project.year && <span className="mono muted small">{project.year}</span>}
        </div>
        <h1 className="page-title">{project.title}</h1>
        <p className="muted lead">{project.summary}</p>
      </div>

      <div className="detail-meta">
        <div>
          <span className="bento-label">Role</span>
          <span className="detail-meta-val">{project.role || "Full Stack"}</span>
        </div>
        <div>
          <span className="bento-label">Year</span>
          <span className="detail-meta-val mono">{project.year || "2026"}</span>
        </div>
        <div>
          <span className="bento-label">Status</span>
          <span className="detail-meta-val">{project.status}</span>
        </div>
      </div>

      <div className="card-media tall">
        {project.image ? (
          <img src={project.image} alt={`${project.title} showcase`} />
        ) : (
          <ProjectArt theme={project.theme} title={project.title} />
        )}
      </div>

      <div className="detail-body">
        <h2>Overview</h2>
        <p className="lead">{project.description}</p>

        {project.highlights?.length > 0 && (
          <>
            <h2>Key Highlights</h2>
            <ul className="highlights">
              {project.highlights.map((h) => (
                <li key={h}>
                  <Icon name="check" size={15} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <h2>Built With</h2>
        <ul className="tags tags-lg">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <div className="actions">
          {project.live && (
            <a className="btn" href={project.live} target="_blank" rel="noreferrer">
              <span>Open live site</span>
              <Icon name="arrowUpRight" size={15} />
            </a>
          )}
          {project.repo && (
            <a className="btn ghost" href={project.repo} target="_blank" rel="noreferrer">
              <Icon name="github" size={15} />
              <span>View source</span>
            </a>
          )}
        </div>
      </div>

      {projects.length > 1 && (
        <nav className="detail-pager" aria-label="More projects">
          <Link to={`/projects/${prev.slug}`} className="pager-card">
            <span className="muted small">
              <Icon name="arrowLeft" size={13} /> Previous
            </span>
            <strong>{prev.title}</strong>
          </Link>
          <Link to={`/projects/${next.slug}`} className="pager-card right">
            <span className="muted small">
              Next <Icon name="arrowRight" size={13} />
            </span>
            <strong>{next.title}</strong>
          </Link>
        </nav>
      )}

      <Footer />
    </section>
  );
}
