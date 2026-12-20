import { useState } from "react";
import { skillCategories, skillRows } from "../data/profile.js";
import useReveal from "../hooks/useReveal.js";
import useSpotlight from "../hooks/useSpotlight.js";
import { Icon } from "./Icons.jsx";

export default function Skills() {
  const [view, setView] = useState("marquee");
  const [ref, visible] = useReveal();
  const handleMove = useSpotlight();

  return (
    <section ref={ref} className={`reveal ${visible ? "in" : ""}`}>
      <div className="section-head">
        <h2>
          <span className="section-index mono">02</span>
          Stack &amp; Skills
        </h2>
        <div className="segmented" role="group" aria-label="Skills view">
          <button
            type="button"
            className={view === "marquee" ? "active" : ""}
            onClick={() => setView("marquee")}
            aria-pressed={view === "marquee"}
          >
            <Icon name="layers" size={13} />
            <span>Flow</span>
          </button>
          <button
            type="button"
            className={view === "grid" ? "active" : ""}
            onClick={() => setView("grid")}
            aria-pressed={view === "grid"}
          >
            <Icon name="grid" size={13} />
            <span>Grid</span>
          </button>
        </div>
      </div>

      {view === "marquee" ? (
        <div className="marquees">
          {skillRows.map((row, i) => (
            <div className="marquee" key={i}>
              <ul className={`track ${i % 2 ? "reverse" : ""}`}>
                {[...row, ...row].map((s, j) => (
                  <li key={j} aria-hidden={j >= row.length}>
                    <span className="skill-dot" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="skill-grid">
          {skillCategories.map((cat) => (
            <div className="skill-cat spotlight" key={cat.title} onMouseMove={handleMove}>
              <h3>{cat.title}</h3>
              <p className="muted small">{cat.description}</p>
              <ul className="tags">
                {cat.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
