import { Link } from "react-router-dom";
import useSpotlight from "../hooks/useSpotlight.js";
import ProjectArt from "./ProjectArt.jsx";
import { Icon } from "./Icons.jsx";

export default function ProjectCard({ project }) {
  const { slug, title, summary, status, tags, image, theme, year, live, repo } = project;
  const handleMove = useSpotlight();
  const isLive = status?.toLowerCase() === "live";

  return (
    <article className="card spotlight" onMouseMove={handleMove}>
      <Link to={`/projects/${slug}`} className="card-link" aria-label={`View ${title} case study`} />
      <div className="card-media">
        {image ? (
          <img src={image} alt={`${title} preview`} />
        ) : (
          <ProjectArt theme={theme} title={title} />
        )}
        {year && <span className="card-year mono">{year}</span>}
      </div>
      <div className="card-body">
        <div className="card-head">
          <h3>{title}</h3>
          {status && (
            <span className={`badge ${isLive ? "badge-live" : "badge-wip"}`}>
              {isLive && <i className="badge-dot" aria-hidden="true" />}
              {status}
            </span>
          )}
        </div>
        <p className="muted">{summary}</p>
        <div className="card-foot">
          <ul className="tags">
            {tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="card-actions">
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noreferrer"
                className="card-mini-link"
                aria-label={`${title} live site`}
                title="Live site"
              >
                <Icon name="globe" size={14} />
              </a>
            )}
            {repo && (
              <a
                href={repo}
                target="_blank"
                rel="noreferrer"
                className="card-mini-link"
                aria-label={`${title} source code`}
                title="Source code"
              >
                <Icon name="github" size={14} />
              </a>
            )}
            <span className="card-cta small">
              Read <Icon name="arrowRight" size={13} />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
