import { useState } from "react";
import { profile } from "../data/profile.js";
import useClock from "../hooks/useClock.js";
import useReveal from "../hooks/useReveal.js";
import useSpotlight from "../hooks/useSpotlight.js";
import { Icon } from "./Icons.jsx";

export default function Overview({ onCopyEmail }) {
  const { shortTime, date } = useClock(profile.timezone);
  const [copied, setCopied] = useState(false);
  const [ref, visible] = useReveal();
  const handleMove = useSpotlight();

  const copy = () => {
    onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section ref={ref} className={`reveal ${visible ? "in" : ""}`}>
      <div className="section-head">
        <h2>
          <span className="section-index mono">01</span>
          Overview
        </h2>
        <span className="section-sub muted small">At a glance</span>
      </div>

      <div className="bento">
        <div className="bento-card spotlight span-2" onMouseMove={handleMove}>
          <div className="bento-label">
            <Icon name="sparkles" size={14} />
            <span>Currently</span>
          </div>
          <p className="bento-main">{profile.now || profile.headline}</p>
        </div>

        <div className="bento-card spotlight" onMouseMove={handleMove}>
          <div className="bento-label">
            <Icon name="mapPin" size={14} />
            <span>Based in</span>
          </div>
          <p className="bento-value">{profile.location}</p>
          <span className="muted small mono">{profile.pronouns}</span>
        </div>

        <div className="bento-card spotlight" onMouseMove={handleMove}>
          <div className="bento-label">
            <Icon name="clock" size={14} />
            <span>Local time</span>
          </div>
          <p className="bento-value mono">{shortTime}</p>
          <span className="muted small">{date}</span>
        </div>

        <div className="bento-card spotlight span-2 bento-email" onMouseMove={handleMove}>
          <div>
            <div className="bento-label">
              <Icon name="mail" size={14} />
              <span>Email</span>
            </div>
            <a className="bento-value email-link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          <button
            type="button"
            className={`copy-pill ${copied ? "copied" : ""}`}
            onClick={copy}
            aria-label="Copy email address"
          >
            <Icon name={copied ? "check" : "copy"} size={14} />
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>

      <ul className="socials" aria-label="Social links">
        {profile.socials.map((s) => (
          <li key={s.label}>
            <a href={s.url} target="_blank" rel="noreferrer">
              <Icon name={s.icon} size={15} />
              <span>{s.label}</span>
              <Icon name="arrowUpRight" size={13} className="ext-arrow" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
