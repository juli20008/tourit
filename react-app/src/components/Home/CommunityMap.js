import React, { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import MAP from "../../data/communityMap";
import COMMUNITIES from "../../data/communities";

// Featured communities as clickable areas on a stylised south York Region map,
// with a linked list beside it (hovering either highlights both).
export default function CommunityMap({ t }) {
  const history = useHistory();
  const [hover, setHover] = useState(null);
  const go = (slug) => history.push(`/community/${slug}`);

  return (
    <div className="cmap">
      <div className="cmap-map">
        <svg viewBox={`0 0 ${MAP.w} ${MAP.h}`} className="cmap-svg" role="img"
             aria-label={t("万锦和列治文山重点社区地图", "Map of featured Markham and Richmond Hill communities")}>
          <rect x="0" y="0" width={MAP.w} height={MAP.h} className="cmap-bg" />
          <text x={MAP.rh[0]} y={MAP.rh[1]} className="cmap-city">{t("列治文山", "RICHMOND HILL")}</text>
          <text x={MAP.mk[0]} y={MAP.mk[1]} className="cmap-city" textAnchor="end">{t("万锦", "MARKHAM")}</text>

          {MAP.roads.map((r) => <path key={r.name} d={r.d} className="cmap-road" />)}
          <path d={MAP.h404} className="cmap-hwy" />
          <path d={MAP.h407} className="cmap-hwy" />

          {COMMUNITIES.map((c) => {
            const g = MAP.comm[c.slug];
            if (!g) return null;
            return (
              <path key={c.slug} d={g.d}
                className={`cmap-area ${hover === c.slug ? "on" : ""}`}
                onMouseEnter={() => setHover(c.slug)} onMouseLeave={() => setHover(null)}
                onClick={() => go(c.slug)}>
                <title>{t(c.zh, c.en)}</title>
              </path>
            );
          })}

          {MAP.roads.map((r) => (
            <text key={r.name + "-l"} x={r.lab[0]} y={r.lab[1]} className="cmap-roadlabel"
              textAnchor="middle" transform={r.dir === "ns" ? `rotate(-80 ${r.lab[0]} ${r.lab[1]})` : undefined}>{r.name}</text>
          ))}
          <g className="cmap-hwybadge">
            <rect x={MAP.lab404[0] - 13} y={MAP.lab404[1] - 7} width="26" height="13" rx="3" />
            <text x={MAP.lab404[0]} y={MAP.lab404[1] + 3} textAnchor="middle">404</text>
            <rect x={MAP.lab407[0] - 13} y={MAP.lab407[1] - 7} width="26" height="13" rx="3" />
            <text x={MAP.lab407[0]} y={MAP.lab407[1] + 3} textAnchor="middle">407</text>
          </g>

          {COMMUNITIES.map((c) => {
            const g = MAP.comm[c.slug];
            if (!g) return null;
            const label = t(c.zh, c.en);
            return (
              <text key={c.slug + "-n"} x={g.cx} y={g.cy + 4} textAnchor="middle"
                className={`cmap-label ${hover === c.slug ? "on" : ""}`} pointerEvents="none">{label}</text>
            );
          })}
        </svg>
        <p className="cmap-note">{t("社区范围为示意，以 TRREB 社区划分为准。", "Boundaries are approximate; TRREB community boundaries apply.")}</p>
      </div>

      <ul className="cmap-list">
        {COMMUNITIES.map((c) => (
          <li key={c.slug}>
            <Link to={`/community/${c.slug}`} className={hover === c.slug ? "on" : ""}
              onMouseEnter={() => setHover(c.slug)} onMouseLeave={() => setHover(null)}>
              <span className="cmap-list-tag">{t(c.city[0], c.city[1])} · {t(c.tag[0], c.tag[1])}</span>
              <span className="cmap-list-name">{t(c.zh, c.en)}{c.zh !== c.en && <em>{t(c.en, c.zh)}</em>}</span>
              <i className="fa-solid fa-arrow-right" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
