import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { profile, projects } from "../data/profile.js";
import { Icon } from "./Icons.jsx";

export default function CommandPalette({
  open,
  onClose,
  onToggleTheme,
  onCopyEmail,
  onCycleScene,
  scene,
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const items = useMemo(() => {
    const base = [
      {
        id: "home",
        group: "Navigate",
        label: "Home",
        hint: "/",
        icon: "home",
        run: () => navigate("/"),
      },
      {
        id: "projects",
        group: "Navigate",
        label: "All Projects",
        hint: `${projects.length} builds`,
        icon: "layers",
        run: () => navigate("/projects"),
      },
      {
        id: "contact",
        group: "Navigate",
        label: "Jump to Contact",
        hint: "#contact",
        icon: "mail",
        run: () => {
          navigate("/");
          setTimeout(() => {
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          }, 120);
        },
      },
      ...projects.map((p) => ({
        id: `proj-${p.slug}`,
        group: "Projects",
        label: p.title,
        hint: p.status,
        icon: "code",
        run: () => navigate(`/projects/${p.slug}`),
      })),
      {
        id: "theme",
        group: "Actions",
        label: "Toggle Light / Dark Theme",
        hint: "Appearance",
        icon: "sun",
        run: onToggleTheme,
      },
      {
        id: "scene",
        group: "Actions",
        label: `Cycle Hero Sky (${scene})`,
        hint: "Dawn · Day · Dusk · Night",
        icon: "sunset",
        run: onCycleScene,
      },
      {
        id: "email",
        group: "Actions",
        label: "Copy Email Address",
        hint: profile.email,
        icon: "copy",
        run: onCopyEmail,
      },
      ...profile.socials.map((s) => ({
        id: `soc-${s.label}`,
        group: "Links",
        label: s.label,
        hint: "External",
        icon: s.icon || "arrowUpRight",
        run: () => window.open(s.url, "_blank", "noopener,noreferrer"),
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [query, navigate, onToggleTheme, onCopyEmail, onCycleScene, scene]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => (items.length ? (i + 1) % items.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => (items.length ? (i - 1 + items.length) % items.length : 0));
      } else if (e.key === "Enter" && items[active]) {
        e.preventDefault();
        items[active].run();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items, active, onClose]);

  if (!open) return null;

  const grouped = items.reduce((acc, item, idx) => {
    (acc[item.group] ||= []).push({ ...item, idx });
    return acc;
  }, {});

  return (
    <div className="palette-backdrop" role="dialog" aria-modal="true" aria-label="Quick navigation" onMouseDown={onClose}>
      <div className="palette" onMouseDown={(e) => e.stopPropagation()}>
        <div className="palette-head">
          <Icon name="search" size={16} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, project, or action..."
            aria-label="Search commands"
          />
          <kbd className="palette-esc">ESC</kbd>
        </div>
        <div className="palette-list">
          {items.length === 0 ? (
            <p className="palette-empty muted small">No matches for “{query}”.</p>
          ) : (
            Object.entries(grouped).map(([group, groupItems]) => (
              <div key={group} className="palette-group">
                <div className="palette-group-title">{group}</div>
                {groupItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`palette-item ${item.idx === active ? "active" : ""}`}
                    onMouseEnter={() => setActive(item.idx)}
                    onClick={() => {
                      item.run();
                      onClose();
                    }}
                  >
                    <Icon name={item.icon} size={15} />
                    <span className="palette-item-label">{item.label}</span>
                    <span className="palette-item-hint">{item.hint}</span>
                  </button>
                ))}
              </div>
            ))
          )}
        </div>
        <div className="palette-foot muted small">
          <span>↑↓ Navigate</span>
          <span>↵ Select</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
}
