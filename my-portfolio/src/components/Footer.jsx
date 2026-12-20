import { Link } from "react-router-dom";
import { profile } from "../data/profile.js";
import { Icon } from "./Icons.jsx";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">
      <div className="footer-row">
        <div className="footer-id">
          <span className="brand-inline">
            {profile.name}
          </span>
          <span className="muted small">
            &copy; {new Date().getFullYear()} &middot; Crafted with React &amp; Vite
          </span>
        </div>
        <div className="footer-links">
          <Link to="/" className="small muted">Home</Link>
          <Link to="/projects" className="small muted">Projects</Link>
          <button type="button" className="back-top" onClick={scrollTop} aria-label="Back to top">
            <span>Top</span>
            <Icon name="arrowUp" size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
