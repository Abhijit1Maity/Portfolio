import { useEffect, useMemo, useState } from "react";
import { profile } from "../data/profile.js";
import useReveal from "../hooks/useReveal.js";
import useSpotlight from "../hooks/useSpotlight.js";
import { Icon } from "./Icons.jsx";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function generateSampleData() {
  const days = [];
  const today = new Date();
  const totalDays = 365;
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const dayOfWeek = d.getDay();
    const weekendFactor = dayOfWeek === 0 || dayOfWeek === 6 ? 0.6 : 1;
    const wave = Math.sin(i / 18) * 0.25 + 0.55;
    const r = rand() * weekendFactor * wave;
    let level = 0;
    let count = 0;
    if (r > 0.62) {
      level = 4;
      count = 7 + Math.floor(rand() * 7);
    } else if (r > 0.45) {
      level = 3;
      count = 4 + Math.floor(rand() * 4);
    } else if (r > 0.28) {
      level = 2;
      count = 2 + Math.floor(rand() * 2);
    } else if (r > 0.16) {
      level = 1;
      count = 1;
    }
    days.push({ date: iso, count, level });
  }
  return { contributions: days };
}

function computeStats(days) {
  let total = 0;
  let activeDays = 0;
  let longest = 0;
  let current = 0;
  let peak = { count: 0, date: "" };

  for (const d of days) {
    total += d.count;
    if (d.count > 0) {
      activeDays += 1;
      current += 1;
      if (current > longest) longest = current;
      if (d.count > peak.count) peak = { count: d.count, date: d.date };
    } else {
      current = 0;
    }
  }
  return { total, activeDays, longest, peak };
}

export default function GithubHeatmap() {
  const isPlaceholder = !profile.github || profile.github === "your-github-username";
  const [data, setData] = useState(() => (isPlaceholder ? generateSampleData() : null));
  const [isSample, setIsSample] = useState(isPlaceholder);
  const [hover, setHover] = useState(null);
  const [ref, visible] = useReveal();
  const handleMove = useSpotlight();
  const profileUrl = `https://github.com/${profile.github}`;

  useEffect(() => {
    if (isPlaceholder) return;
    const ctrl = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${profile.github}?y=last`, {
      signal: ctrl.signal,
    })
      .then((r) => {
        if (!r.ok) throw new Error("bad response");
        return r.json();
      })
      .then((json) => {
        if (Array.isArray(json?.contributions) && json.contributions.length) {
          setData(json);
          setIsSample(false);
        } else {
          throw new Error("empty");
        }
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          setData(generateSampleData());
          setIsSample(true);
        }
      });
    return () => ctrl.abort();
  }, [isPlaceholder]);

  const parsed = useMemo(() => {
    if (!data?.contributions?.length) return null;
    const days = data.contributions;
    const offset = new Date(`${days[0].date}T00:00:00`).getDay();
    const cells = [...Array(offset).fill(null), ...days];
    const stats = computeStats(days);

    // Month markers per week column
    const monthLabels = [];
    let lastMonth = -1;
    const weekCount = Math.ceil(cells.length / 7);
    for (let w = 0; w < weekCount; w++) {
      const sample = cells[w * 7] || cells.slice(w * 7, w * 7 + 7).find(Boolean);
      if (sample) {
        const m = new Date(`${sample.date}T00:00:00`).getMonth();
        if (m !== lastMonth) {
          monthLabels.push({ week: w, label: MONTHS[m] });
          lastMonth = m;
        }
      }
    }
    return { cells, stats, monthLabels, weekCount };
  }, [data]);

  return (
    <section ref={ref} className={`reveal ${visible ? "in" : ""}`}>
      <div className="section-head">
        <h2>
          <span className="section-index mono">04</span>
          GitHub Activity
        </h2>
        <span className="section-sub muted small mono">
          {isSample ? "Sample preview" : `@${profile.github}`}
        </span>
      </div>

      <div className="heat-card spotlight" onMouseMove={handleMove}>
        {!parsed ? (
          <p className="muted small">Loading contributions…</p>
        ) : (
          <>
            <div className="heat-stats">
              <div>
                <span className="stat-num mono">{parsed.stats.total}</span>
                <span className="stat-lbl muted small">Total commits</span>
              </div>
              <div>
                <span className="stat-num mono">{parsed.stats.longest}d</span>
                <span className="stat-lbl muted small">Longest streak</span>
              </div>
              <div>
                <span className="stat-num mono">{parsed.stats.activeDays}</span>
                <span className="stat-lbl muted small">Active days</span>
              </div>
              <div>
                <span className="stat-num mono">{parsed.stats.peak.count}</span>
                <span className="stat-lbl muted small">Peak day</span>
              </div>
            </div>

            <div className="heat-scroll">
              <div className="heat-months" style={{ width: `${parsed.weekCount * 14 - 3}px` }}>
                {parsed.monthLabels.map((m) => (
                  <span
                    key={`${m.label}-${m.week}`}
                    className="month-lbl mono"
                    style={{ left: `${m.week * 14}px` }}
                  >
                    {m.label}
                  </span>
                ))}
              </div>
              <div
                className="heat"
                role="img"
                aria-label={`${parsed.stats.total} contributions in the last year`}
                onMouseLeave={() => setHover(null)}
              >
                {parsed.cells.map((d, i) =>
                  d ? (
                    <span
                      key={d.date}
                      className={`lv lv${d.level}`}
                      title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                      onMouseEnter={() => setHover(d)}
                    />
                  ) : (
                    <span key={`gap-${i}`} className="lv gap" />
                  )
                )}
              </div>
            </div>

            <div className="heat-foot">
              <span className="heat-tooltip mono small muted">
                {hover
                  ? `${hover.count} contribution${hover.count === 1 ? "" : "s"} on ${hover.date}`
                  : isSample
                    ? "Add your GitHub username in profile.js for live stats"
                    : "Hover any square for daily details"}
              </span>
              <div className="heat-legend small muted">
                <span>Less</span>
                <i className="lv" />
                <i className="lv lv1" />
                <i className="lv lv2" />
                <i className="lv lv3" />
                <i className="lv lv4" />
                <span>More</span>
              </div>
            </div>
          </>
        )}

        {!isSample && (
          <a className="heat-gh-link small" href={profileUrl} target="_blank" rel="noreferrer">
            <Icon name="github" size={14} />
            <span>View profile on GitHub</span>
            <Icon name="arrowUpRight" size={13} />
          </a>
        )}
      </div>
    </section>
  );
}
