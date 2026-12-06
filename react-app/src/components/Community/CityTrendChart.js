import React, { useRef, useState } from "react";
import { YORK_DETACHED, PEAK_2022_02 } from "../../data/yorkDetached";

// Small interactive chart for one city: detached median this year (solid),
// last year (dashed) and the Feb 2022 peak (dotted). Hover / tap for values.

const W = 640, H = 300;
const PAD = { l: 92, r: 78, t: 18, b: 30 };
const MONTHS = 12;
const MON_EN = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmtK = (v) => `$${Math.round(v / 1000).toLocaleString("en-CA")}K`;
const fmtFull = (v) => `$${Math.round(v).toLocaleString("en-CA")}`;
const pct = (a, b) => ((a - b) / b) * 100;
const sign = (v) => `${v > 0 ? "+" : ""}${v.toFixed(1)}%`;

export default function CityTrendChart({ cityEn, t }) {
  const c = YORK_DETACHED.find((x) => x.en === cityEn);
  const peak = PEAK_2022_02[cityEn];
  const [hoverM, setHoverM] = useState(null);
  const svgRef = useRef(null);
  if (!c) return null;

  const cur = c.y2026.map((p) => p[1]);
  const prev = c.y2025.map((p) => p[1]);
  const last = cur.length - 1;
  const vals = [...cur, ...prev, ...(peak ? [peak] : [])];
  const step = 25000;
  const yMin = Math.floor((Math.min(...vals) * 0.97) / step) * step;
  const yMax = Math.ceil((Math.max(...vals) * 1.03) / step) * step;
  const ticks = [0, 1, 2, 3].map((i) => yMin + ((yMax - yMin) * i) / 3);

  const x = (m) => PAD.l + (m * (W - PAD.l - PAD.r)) / (MONTHS - 1);
  const y = (v) => PAD.t + ((yMax - v) * (H - PAD.t - PAD.b)) / (yMax - yMin);
  const line = (arr) => arr.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");

  const onMove = (e) => {
    const r = svgRef.current.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const m = Math.round(((px - PAD.l) * (MONTHS - 1)) / (W - PAD.l - PAD.r));
    setHoverM(m >= 0 && m < MONTHS ? m : null);
  };
  const monthLabel = (m) => t(`${m + 1}月`, MON_EN[m]);
  const lineColor = "#2f6fd0";

  return (
    <div className="ctc">
      <div className="ctc-head">
        <h3 className="ctc-title">{t(`${c.zh} 独立屋中位价`, `${c.en} detached median`)}</h3>
        <div className="ctc-key">
          <span><i className="ctc-k solid" />2026</span>
          <span><i className="ctc-k dashed" />2025</span>
          {peak && <span><i className="ctc-k dotted" />{t("2022 年 2 月峰值", "Feb 2022 peak")}</span>}
        </div>
      </div>
      <div className="ctc-plot">
        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="ctc-svg"
          onMouseMove={onMove} onMouseLeave={() => setHoverM(null)}
          onTouchStart={(e) => onMove(e.touches[0])} onTouchMove={(e) => onMove(e.touches[0])}>
          {ticks.map((v) => (
            <g key={v}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="ydc-grid" />
              <text x={PAD.l - 8} y={y(v) + 4} className="ydc-axis" textAnchor="end">{fmtK(v)}</text>
            </g>
          ))}
          {Array.from({ length: MONTHS }, (_, m) => m % 2 === 0 && (
            <text key={m} x={x(m)} y={H - 8} className="ydc-axis" textAnchor="middle">{monthLabel(m)}</text>
          ))}
          {peak && (
            <g>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(peak)} y2={y(peak)} stroke="#9a968d" strokeWidth="1.6" strokeDasharray="2 4" />
              <circle cx={W - PAD.r} cy={y(peak)} r="3.5" fill="#9a968d" />
              <text x={W - PAD.r} y={y(peak) - 8} className="ctc-peak" textAnchor="end">
                {t("22-02 峰值", "Feb-22 peak")} {fmtK(peak)}
              </text>
            </g>
          )}
          <path d={line(prev)} fill="none" stroke={lineColor} strokeWidth="1.6" strokeDasharray="6 5" opacity="0.55" />
          <path d={line(cur)} fill="none" stroke={lineColor} strokeWidth="2.4" />
          <circle cx={x(last)} cy={y(cur[last])} r="4.5" fill={lineColor} />
          <text x={x(last) + 9} y={y(cur[last]) + 4} className="ctc-end" fill={lineColor}>{fmtK(cur[last])}</text>
          {hoverM !== null && (
            <g>
              <line x1={x(hoverM)} x2={x(hoverM)} y1={PAD.t} y2={H - PAD.b} className="ydc-cursor" />
              {cur[hoverM] && <circle cx={x(hoverM)} cy={y(cur[hoverM])} r="4" fill="#fff" stroke={lineColor} strokeWidth="2" />}
              <circle cx={x(hoverM)} cy={y(prev[hoverM])} r="3.5" fill="#fff" stroke={lineColor} strokeWidth="1.5" opacity="0.7" />
            </g>
          )}
        </svg>
        {hoverM !== null && (
          <div className="ctc-tip" style={{ left: `${(x(hoverM) / W) * 100}%`, transform: hoverM > 6 ? "translateX(calc(-100% - 12px))" : "translateX(12px)" }}>
            <div className="ydc-tip-title">{monthLabel(hoverM)}</div>
            {cur[hoverM] && <div>2026：{fmtFull(cur[hoverM])}</div>}
            <div className="ctc-tip-prev">2025：{fmtFull(prev[hoverM])}</div>
            {cur[hoverM] && (
              <div className={pct(cur[hoverM], prev[hoverM]) >= 0 ? "ctc-up" : "ctc-down"}>
                {t("同比", "YoY")} {sign(pct(cur[hoverM], prev[hoverM]))}
              </div>
            )}
          </div>
        )}
      </div>
      <p className="ctc-foot">
        {monthLabel(last)}{t("同比", " YoY")}{" "}
        <b className={pct(cur[last], prev[last]) >= 0 ? "ctc-up" : "ctc-down"}>{sign(pct(cur[last], prev[last]))}</b>
        {peak && (
          <>
            {" · "}{t("距 2022 年 2 月峰值", "vs Feb 2022 peak")}{" "}
            <b className="ctc-down">{sign(pct(cur[last], peak))}</b>
          </>
        )}
      </p>
    </div>
  );
}
