import { useEffect, useState } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";
import { Icon } from "./Icons.jsx";

export default function Header({ onOpenPalette, theme, onToggleTheme }) {
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? Math.min(1, doc.scrollTop / total) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const goContact = (e) => {
    e.preventDefault();
    if (pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="site-header">
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="container header-row">
        <Link to="/" className="brand" aria-label="Abhijit Maity — Home">
          <span className="brand-mark">am</span>
          <span className="brand-slash">/</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <a href="#contact" onClick={goContact}>Contact</a>
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            title="Quick jump (Ctrl+K)"
          >
            <Icon name="search" size={14} />
            <span className="cmd-label">Search</span>
            <kbd>⌘K</kbd>
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
