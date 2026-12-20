import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile.js";
import useClock from "../hooks/useClock.js";
import { Icon } from "./Icons.jsx";

const SCENES = [
  { id: "dawn", label: "Dawn", icon: "dawn" },
  { id: "day", label: "Day", icon: "sun" },
  { id: "dusk", label: "Dusk", icon: "sunset" },
  { id: "night", label: "Night", icon: "moon" },
];

function initials(name) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Hero({ scene, onSelectScene, onOpenPalette }) {
  const { time, greeting } = useClock(profile.timezone);
  const roles = profile.rolesCycle?.length ? profile.rolesCycle : [profile.headline];
  const [roleIdx, setRoleIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (roles.length <= 1) return;
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % roles.length), 3200);
    return () => clearInterval(id);
  }, [roles.length]);

  const scrollContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
      <div
        className={`banner scene-${scene}`}
        role="img"
        aria-label={`Interactive ${scene} sky banner`}
      >
        {/* Celestial body */}
        <div className="celestial" />

        {/* Stars (visible in night & dawn) */}
        <div className="stars" aria-hidden="true">
          <span style={{ left: "9%", top: "24%", width: "2px", height: "2px" }} />
          <span style={{ left: "18%", top: "48%", width: "1.5px", height: "1.5px" }} />
          <span style={{ left: "27%", top: "18%", width: "2px", height: "2px" }} />
          <span style={{ left: "36%", top: "38%", width: "1.5px", height: "1.5px" }} />
          <span style={{ left: "48%", top: "22%", width: "2px", height: "2px" }} />
          <span style={{ left: "58%", top: "44%", width: "1.5px", height: "1.5px" }} />
          <span style={{ left: "66%", top: "16%", width: "2.5px", height: "2.5px" }} />
          <span style={{ left: "78%", top: "30%", width: "1.5px", height: "1.5px" }} />
          <span style={{ left: "89%", top: "22%", width: "2px", height: "2px" }} />
          <span style={{ left: "93%", top: "46%", width: "1.5px", height: "1.5px" }} />
        </div>

        {/* Soft drifting clouds */}
        <div className="cloud cloud-1" aria-hidden="true" />
        <div className="cloud cloud-2" aria-hidden="true" />

        {/* Layered editorial horizon hills */}
        <svg className="hills" viewBox="0 0 800 120" preserveAspectRatio="none" aria-hidden="true">
          <path
            className="hill-back"
            d="M0,78 C110,44 210,96 340,66 C470,36 590,88 720,56 C760,46 785,52 800,58 L800,120 L0,120 Z"
          />
          <path
            className="hill-mid"
            d="M0,92 C140,64 260,104 410,78 C550,54 670,96 800,72 L800,120 L0,120 Z"
          />
          <path
            className="hill-front"
            d="M0,104 C160,88 310,114 490,94 C620,80 720,104 800,96 L800,120 L0,120 Z"
          />
        </svg>

        {/* Top bar inside banner */}
        <div className="banner-top">
          <span className="banner-pill mono">
            <span className="live-dot" />
            {greeting}
          </span>
          <div className="scene-switcher" role="group" aria-label="Change sky atmosphere">
            {SCENES.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`scene-btn ${scene === s.id ? "active" : ""}`}
                onClick={() => onSelectScene(s.id)}
                title={`${s.label} sky`}
                aria-label={`${s.label} sky`}
                aria-pressed={scene === s.id}
              >
                <Icon name={s.icon} size={13} />
              </button>
            ))}
          </div>
        </div>

        {/* Bottom clock pill */}
        <div className="banner-bottom">
          <span className="clock mono">
            <span>IST</span>
            <span className="sep">&middot;</span>
            <span>{time}</span>
          </span>
        </div>
      </div>

      <div className="hero-profile-row">
        <div className="avatar-wrap">
          <div className="avatar">
            {profile.avatar && !imgFailed ? (
              <img
                src={profile.avatar}
                alt={profile.name}
                onError={() => setImgFailed(true)}
              />
            ) : (
              <span>{initials(profile.name)}</span>
            )}
          </div>
          <span className="status-ring" title={profile.availability} />
        </div>
        {profile.availability && (
          <span className="availability-pill">
            <span className="pulse-dot" />
            {profile.availability}
          </span>
        )}
      </div>

      <div className="hero-copy">
        <h1>
          {profile.firstName || profile.name}{" "}
          {profile.lastName && <em className="serif-italic">{profile.lastName}</em>}
        </h1>
        <div className="hero-meta">
          <span className="mono muted small">{profile.age} y/o</span>
          <span className="meta-dot">&middot;</span>
          <span className="role-cycle" key={roleIdx}>
            {roles[roleIdx]}
          </span>
        </div>
        <p className="lead hero-tagline">{profile.tagline}</p>

        <ul className="bullets">
          {profile.bullets.map((b) => (
            <li key={b}>
              <span className="bullet-mark" aria-hidden="true" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="hero-actions">
          <Link to="/projects" className="btn">
            <span>Explore Projects</span>
            <Icon name="arrowRight" size={16} />
          </Link>
          <button type="button" className="btn ghost" onClick={scrollContact}>
            Get in touch
          </button>
          <button type="button" className="hint-cmd" onClick={onOpenPalette}>
            Press <kbd>⌘K</kbd> to jump
          </button>
        </div>
      </div>
    </section>
  );
}
