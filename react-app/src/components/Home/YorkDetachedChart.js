import React, { useMemo, useRef, useState } from "react";
import { YORK_DETACHED } from "../../data/yorkDetached";

// Interactive line chart: York Region detached price by municipality,
// this year (solid) vs last year (dashed). Hand-rolled SVG, no chart lib.

const W = 1000, H = 440;
const PAD = { l: 64, r: 150, t: 16, b: 34 };
const MONTHS = 12;
const fmtK = (v) => `$${Math.round(v / 1000).toLocaleString("en-CA")}K`;
const fmtFull = (v) => `$${Math.round(v).toLocaleString("en-CA")}`;

export default function YorkDetachedChart({ t }) {
  const [metric, setMetric] = useState(1);          // 0 = average, 1 = median
  const [compare, setCompare] = useState(true);
  const [focus, setFocus] = useState(null);         // highlighted city (en)
  const [hoverM, setHoverM] = useState(null);       // hovered month index
  const svgRef = useRef(null);

  const lastMonth = YORK_DETACHED[0].y2026.length;  // months with 2026 data

  const { yMin, yMax, ticks } = useMemo(() => {
    const vals = [];
    YORK_DETACHED.forEach((c) => {
      c.y2026.forEach((p) => vals.push(p[metric]));
      if (compare) c.y2025.forEach((p) => vals.push(p[metric]));
    });
    const lo = Math.min(...vals), hi = Math.max(...vals);
    const step = 50000;
    const yMin = Math.floor((lo * 0.97) / step) * step;
    const yMax = Math.ceil((hi * 1.02) / step) * step;
    const n = 5, ticks = [];
    for (let i = 0; i <= n; i++) ticks.push(yMin + ((yMax - yMin) * i) / n);
    return { yMin, yMax, ticks };
  }, [metric, compare]);

  const x = (m) => PAD.l + (m * (W - PAD.l - PAD.r)) / (MONTHS - 1);
  const y = (v) => PAD.t + ((yMax - v) * (H - PAD.t - PAD.b)) / (yMax - yMin);
  const path = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p[metric]).toFixed(1)}`).join("");

  // End-of-line labels, nudged apart so they don't overlap
  const labels = useMemo(() => {
    const L = YORK_DETACHED.map((c) => ({ c, y: y(c.y2026[lastMonth - 1][metric]) })).sort((a, b) => a.y - b.y);
    for (let i = 1; i < L.length; i++) if (L[i].y - L[i - 1].y < 15) L[i].y = L[i - 1].y + 15;
    return L;
  }, [metric, yMin, yMax]); // eslint-disable-line react-hooks/exhaustive-deps

  const onMove = (e) => {
    const r = svgRef.current.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const m = Math.round(((px - PAD.l) * (MONTHS - 1)) / (W - PAD.l - PAD.r));
    setHoverM(m >= 0 && m < MONTHS ? m : null);
  };

  const dim = (c) => (focus && focus !== c.en ? 0.12 : 1);
  const name = (c) => t(c.zh, c.en);
  const tipRows = hoverM === null ? [] : YORK_DETACHED
    .filter((c) => !focus || focus === c.en)
    .map((c) => ({ c, cur: c.y2026[hoverM]?.[metric], prev: c.y2025[hoverM]?.[metric] }))
    .sort((a, b) => (b.cur ?? b.prev ?? 0) - (a.cur ?? a.prev ?? 0));
  const tipLeft = hoverM !== null && hoverM > 7;

  return (
    <div className="ydc">
      <div className="ydc-controls">
        <label className="ydc-check">
          <input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} />
          {t("对比 2025 同期", "Compare with 2025")}
        </label>
        <div className="ydc-seg">
          <button className={metric === 0 ? "on" : ""} onClick={() => setMetric(0)}>{t("均价", "Average")}</button>
          <button className={metric === 1 ? "on" : ""} onClick={() => setMetric(1)}>{t("中位价", "Median")}</button>
        </div>
      </div>

      <div className="ydc-plot">
        <div className="ydc-scroll">
        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="ydc-svg"
          onMouseMove={onMove} onMouseLeave={() => setHoverM(null)}
          onTouchStart={(e) => onMove(e.touches[0])} onTouchMove={(e) => onMove(e.touches[0])}>
          {ticks.map((v) => (
            <g key={v}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="ydc-grid" />
              <text x={PAD.l - 8} y={y(v) + 4} className="ydc-axis" textAnchor="end">{fmtK(v)}</text>
            </g>
          ))}
          {Array.from({ length: MONTHS }, (_, m) => (
            <text key={m} x={x(m)} y={H - 10} className="ydc-axis" textAnchor="middle">{t(`${m + 1}月`, ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][m])}</text>
          ))}
          {hoverM !== null && <line x1={x(hoverM)} x2={x(hoverM)} y1={PAD.t} y2={H - PAD.b} className="ydc-cursor" />}

          {compare && YORK_DETACHED.map((c) => (
            <path key={c.en + "-25"} d={path(c.y2025)} fill="none" stroke={c.color}
              strokeWidth="1.6" strokeDasharray="6 5" opacity={0.55 * dim(c)} />
          ))}
          {YORK_DETACHED.map((c) => (
            <g key={c.en} opacity={dim(c)}>
              <path d={path(c.y2026)} fill="none" stroke={c.color} strokeWidth={focus === c.en ? 3.4 : 2.2} />
              <circle cx={x(lastMonth - 1)} cy={y(c.y2026[lastMonth - 1][metric])} r="4" fill={c.color} />
              {hoverM !== null && c.y2026[hoverM] && (
                <circle cx={x(hoverM)} cy={y(c.y2026[hoverM][metric])} r="3.5" fill="#fff" stroke={c.color} strokeWidth="2" />
              )}
            </g>
          ))}
          {labels.map(({ c, y: ly }) => (
            <text key={c.en} x={x(lastMonth - 1) + 10} y={ly + 4} fill={c.color} opacity={dim(c)}
              className="ydc-endlabel" onClick={() => setFocus(focus === c.en ? null : c.en)}>{name(c)}</text>
          ))}
        </svg>
        </div>

        {hoverM !== null && tipRows.length > 0 && (
          <div className="ydc-tip" style={{ left: `${(x(hoverM) / W) * 100}%`, transform: tipLeft ? "translateX(calc(-100% - 14px))" : "translateX(14px)" }}>
            <div className="ydc-tip-title">{t(`${hoverM + 1}月`, ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][hoverM])} · {t(metric ? "中位价" : "均价", metric ? "Median" : "Average")}</div>
            {tipRows.map(({ c, cur, prev }) => (
              <div key={c.en} className="ydc-tip-row">
                <span className="ydc-dot" style={{ background: c.color }} />
                <span className="ydc-tip-name">{name(c)}</span>
                <span className="ydc-tip-val">{cur ? fmtFull(cur) : "—"}</span>
                {compare && prev && cur && (
                  <span className={`ydc-tip-chg ${cur >= prev ? "up" : "down"}`}>{cur >= prev ? "+" : ""}{(((cur - prev) / prev) * 100).toFixed(1)}%</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="ydc-legend">
        {YORK_DETACHED.map((c) => (
          <button key={c.en} onClick={() => setFocus(focus === c.en ? null : c.en)}
            className={focus === c.en ? "on" : focus ? "off" : ""}>
            <span className="ydc-swatch" style={{ background: c.color }} />{name(c)}
          </button>
        ))}
      </div>
      <p className="ydc-note">
        {t("实线为 2026 年，虚线为 2025 年同期。点击城市名可单独高亮；百分比为与 2025 年同月相比。未含国王镇（King，每月成交太少，波动过大）。数据来源：TRREB Market Watch。",
           "Solid: 2026; dashed: same month in 2025. Click a city to highlight it; % is vs the same month in 2025. King Twp. excluded (too few sales). Source: TRREB Market Watch.")}
      </p>
    </div>
  );
}
