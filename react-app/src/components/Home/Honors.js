import React from "react";

// Row of medal-style badges under the hero. Only verifiable credentials go
// here; add real awards (name + year) to HONORS when the team provides them.
const HONORS = [
  { icon: "fa-certificate", zh: "RECO 注册经纪", en: "RECO Registered", szh: "安省地产局持牌", sen: "Licensed in Ontario" },
  { icon: "fa-medal", zh: "TRREB 会员", en: "TRREB Member", szh: "多伦多地产局", sen: "Toronto Regional Real Estate Board" },
  { icon: "fa-building-columns", zh: "Bay Street Group", en: "Bay Street Group", szh: "注册经纪公司", sen: "Inc., Brokerage" },
  { icon: "fa-trophy", zh: "10+ 年经验", en: "10+ Years", szh: "大多伦多本地深耕", sen: "Serving the GTA" },
  { icon: "fa-language", zh: "国语 · 英语", en: "Mandarin · English", szh: "全程双语服务", sen: "Bilingual service" },
];

// Laurel wreath drawn around each badge icon
function Laurel() {
  const leaves = [];
  // Left branch: from bottom (~115°) up the side to the top (~235°), SVG angles
  for (let i = 0; i < 7; i++) {
    const a = 118 + i * 19;
    const rad = (a * Math.PI) / 180;
    const cx = 50 + 38 * Math.cos(rad), cy = 50 + 38 * Math.sin(rad);
    const rot = a + 20;                            // leaf along the tangent, tipped outward
    leaves.push(<ellipse key={"l" + i} cx={cx} cy={cy} rx="3.4" ry="8" transform={`rotate(${rot} ${cx} ${cy})`} />);
    const cx2 = 100 - cx;                          // mirror on the right
    leaves.push(<ellipse key={"r" + i} cx={cx2} cy={cy} rx="3.4" ry="8" transform={`rotate(${-rot} ${cx2} ${cy})`} />);
  }
  return <svg viewBox="0 0 100 100" className="hp-honor-laurel" aria-hidden="true">{leaves}</svg>;
}

export default function Honors({ t }) {
  return (
    <section className="hp-honors" aria-label={t("专业资质", "Credentials")}>
      <div className="hp-inner hp-honors-row">
        {HONORS.map((h) => (
          <div key={h.en} className="hp-honor">
            <div className="hp-honor-medal">
              <Laurel />
              <i className={`fa-solid ${h.icon}`} />
            </div>
            <div className="hp-honor-title">{t(h.zh, h.en)}</div>
            <div className="hp-honor-sub">{t(h.szh, h.sen)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
