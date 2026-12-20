import { useCallback, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import useClock from "./hooks/useClock.js";
import useTheme from "./hooks/useTheme.js";
import { profile } from "./data/profile.js";
import { Icon } from "./components/Icons.jsx";

const SCENE_ORDER = ["dawn", "day", "dusk", "night"];

export default function App() {
  const { pathname } = useLocation();
  const { scene: autoScene } = useClock(profile.timezone);
  const [sceneOverride, setSceneOverride] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [theme, toggleTheme] = useTheme();

  const scene = sceneOverride || autoScene;

  const showToast = useCallback((text) => {
    setToast(text);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(id);
  }, [toast]);

  // Scroll to top on navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleCopyEmail = useCallback(() => {
    const fallbackCopy = () => {
      const el = document.createElement("textarea");
      el.value = profile.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(profile.email).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
    showToast(`Copied ${profile.email}`);
  }, [showToast]);

  const handleSelectScene = useCallback(
    (s) => {
      setSceneOverride(s);
      showToast(`Sky set to ${s}`);
    },
    [showToast]
  );

  const handleCycleScene = useCallback(() => {
    const next = SCENE_ORDER[(SCENE_ORDER.indexOf(scene) + 1) % SCENE_ORDER.length];
    setSceneOverride(next);
    showToast(`Sky set to ${next}`);
  }, [scene, showToast]);

  return (
    <div className="app-shell">
      <div className="ambient-bg" aria-hidden="true" />
      <Header onOpenPalette={() => setPaletteOpen(true)} theme={theme} onToggleTheme={toggleTheme} />
      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                scene={scene}
                onSelectScene={handleSelectScene}
                onOpenPalette={() => setPaletteOpen(true)}
                onCopyEmail={handleCopyEmail}
              />
            }
          />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<p className="muted" style={{ marginTop: "3rem" }}>Page not found.</p>} />
        </Routes>
      </main>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        onCopyEmail={handleCopyEmail}
        onCycleScene={handleCycleScene}
        scene={scene}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <Icon name="check" size={14} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
