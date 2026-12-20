// Bespoke CSS/SVG mini-interface previews shown when a project has no screenshot yet.

export default function ProjectArt({ theme = "workspace", title = "" }) {
  if (theme === "weather") {
    return (
      <div className={`art art-weather`} aria-hidden="true">
        <div className="art-orb art-orb-sun" />
        <div className="art-grid-dots" />
        <div className="art-window">
          <div className="art-bar">
            <span className="dot" /><span className="dot" /><span className="dot" />
            <span className="art-bar-label">AQI 42 · Good</span>
          </div>
          <div className="art-weather-body">
            <div className="art-temp">27°</div>
            <div className="art-bars">
              <span style={{ height: "38%" }} />
              <span style={{ height: "54%" }} />
              <span style={{ height: "72%" }} />
              <span style={{ height: "90%" }} className="active" />
              <span style={{ height: "78%" }} />
              <span style={{ height: "60%" }} />
              <span style={{ height: "48%" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "tasks") {
    return (
      <div className={`art art-tasks`} aria-hidden="true">
        <div className="art-grid-dots" />
        <div className="art-kanban">
          <div className="art-col">
            <span className="art-col-h">Today</span>
            <div className="art-task done"><i />Ship API routes</div>
            <div className="art-task active"><i />Polish UI motion</div>
            <div className="art-task"><i />Write docs</div>
          </div>
          <div className="art-col">
            <span className="art-col-h">Streak</span>
            <div className="art-streak-num">14d</div>
            <div className="art-mini-grid">
              <i className="hi" /><i className="mid" /><i className="hi" /><i className="hi" />
              <i className="mid" /><i className="hi" /><i className="hi" /><i className="lo" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="art art-workspace" aria-hidden="true">
      <div className="art-grid-dots" />
      <div className="art-window">
        <div className="art-bar">
          <span className="dot" /><span className="dot" /><span className="dot" />
          <span className="art-bar-label">{title || "notes.md"}</span>
        </div>
        <div className="art-doc">
          <div className="art-doc-line w60 accent" />
          <div className="art-doc-line w90" />
          <div className="art-doc-line w75" />
          <div className="art-doc-chip-row">
            <span className="art-doc-chip">semantic search</span>
            <span className="art-doc-chip">⌘K jump</span>
          </div>
          <div className="art-doc-line w80" />
        </div>
      </div>
    </div>
  );
}
