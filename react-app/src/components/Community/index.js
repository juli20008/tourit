import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import apiFetch from "../../utils/apiFetch";
import setSeo from "../../utils/seo";
import { useT } from "../../utils/lang";
import COMMUNITIES, { mapUrlFor } from "../../data/communities";
import { MARKET, PERIOD, HOME_TYPES, SMALL_SAMPLE } from "../../data/market";
import { ratingFor, RATING_SOURCE } from "../../data/schoolRatings";
import CityTrendChart from "./CityTrendChart";
import "../../css/home.css";
import "../../css/community.css";

const CALENDLY_URL = "https://calendly.com/julie-li-realtor/";
const ext = { target: "_blank", rel: "noopener noreferrer" };
const fmtPrice = (p) => (p ? `$${Number(p).toLocaleString("en-CA")}` : "");
const pct = (cur, base) => (base ? ((cur - base) / base) * 100 : null);

function Change({ v }) {
  if (v === null) return <span className="cm-chg">—</span>;
  const cls = v > 0.05 ? "up" : v < -0.05 ? "down" : "flat";
  return <span className={`cm-chg cm-chg-${cls}`}>{v > 0 ? "+" : ""}{v.toFixed(1)}%</span>;
}

function SchoolGroup({ title, items, rated, t }) {
  if (!items || !items.length) return null;
  return (
    <div className="cm-school-group">
      <div className="cm-school-label">{title}</div>
      <ul className="cm-schools" translate="no">
        {items.map((s) => {
          const r = rated ? ratingFor(s) : undefined;
          return (
            <li key={s}>
              {s}
              {rated && (r !== undefined
                ? <span className={`cm-rating ${r >= 8 ? "hi" : r >= 6 ? "mid" : "lo"}`}>{r.toFixed(1)}/10</span>
                : <span className="cm-rating na">{t("暂无评分", "No rating")}</span>)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function LifeCol({ icon, title, rows, t }) {
  return (
    <div className="cm-life-col">
      <h3 className="cm-life-title"><i className={`fa-solid ${icon}`} /> {title}</h3>
      <ul>
        {rows.map(([name, sub, mins]) => (
          <li key={name + (sub || "")}>
            <span>{name}{sub && <small>{sub}</small>}</span>
            <em>{t(`约 ${mins} 分钟`, `~${mins} min`)}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Community() {
  const { slug } = useParams();
  const t = useT();
  const tr = (pair) => t(pair[0], pair[1]);
  const c = COMMUNITIES.find((x) => x.slug === slug);
  const [listings, setListings] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!c) {
      setSeo({ title: "社区未找到", path: `/community/${slug}`, noindex: true });
      return;
    }
    setSeo({
      title: `${c.zh === c.en ? c.en : `${c.zh} ${c.en}`} 社区介绍 · ${c.city[0]}`,
      description: `${c.intro[0]}`.slice(0, 200),
      path: `/community/${c.slug}`,
    });
    const qs = c.match.map((m) => `name=${encodeURIComponent(m)}`).join("&");
    apiFetch(`/api/listings/community?${qs}`)
      .then((r) => (r.ok ? r.json() : { listings: [] }))
      .then((d) => setListings(d.listings || []))
      .catch(() => setListings([]));
  }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!c) {
    return (
      <div className="hp cm-missing" translate="no">
        <p>{t("没有找到这个社区。", "Community not found.")}</p>
        <Link to="/" className="hp-link-arrow">{t("返回首页", "Back to home")} <i className="fa-solid fa-arrow-right" /></Link>
      </div>
    );
  }

  const others = COMMUNITIES.filter((x) => x.slug !== c.slug);

  return (
    <div className="hp cm" translate="no">
      {/* ── Header ── */}
      <section className="cm-hero">
        <div className="hp-inner">
          <Link to="/#communities" className="cm-back"><i className="fa-solid fa-arrow-left" /> {t("全部重点社区", "All communities")}</Link>
          <p className="hp-eyebrow hp-eyebrow-light">{tr(c.city)} · {tr(c.tag)}</p>
          <h1 className="cm-title">{t(c.zh, c.en)}</h1>
          {c.zh !== c.en && <p className="cm-title-en">{t(c.en, c.zh)}</p>}
          <p className="cm-tagline">{tr(c.tagline)}</p>
        </div>
      </section>

      {/* ── Intro + highlights ── */}
      <section className="hp-section">
        <div className="hp-inner cm-grid">
          <div>
            <p className="hp-eyebrow">{t("社区概况", "Overview")}</p>
            <p className="cm-intro">{tr(c.intro)}</p>
            <div className="cm-block">
              <h3 className="cm-block-title">{t("房屋类型", "Homes")}</h3>
              <p className="cm-block-text">{tr(c.homes)}</p>
            </div>
            <div className="cm-block">
              <h3 className="cm-block-title">{t("学区学校", "Designated schools")}</h3>
              <SchoolGroup t={t} rated title={t("公立 YRDSB", "Public · YRDSB")} items={c.schools.public} />
              <SchoolGroup t={t} rated title={t("天主教 YCDSB", "Catholic · YCDSB")} items={c.schools.catholic} />
              <SchoolGroup t={t} title={t("可申请特色项目", "Application programs")} items={c.schools.programs} />
              <p className="cm-note">
                {t(RATING_SOURCE.zh, RATING_SOURCE.en)}{" "}
                {t("根据 YRDSB / YCDSB 2026-27 学区边界整理。社区内不同街道对应的学校可能不同，具体地址请以两个教育局的 School Locator 为准。",
                   "Based on YRDSB / YCDSB 2026-27 boundaries. Schools vary by street within a community; confirm an address with each board's School Locator.")}
              </p>
            </div>
          </div>
          <div className="cm-facilities">
            <p className="hp-eyebrow">{t("周边设施", "Nearby facilities")}</p>
            {[
              ["hospital", "fa-hospital", "医院（设急诊）", "Hospital (ER)"],
              ["park", "fa-tree", "公园", "Parks"],
              ["library", "fa-book-open", "图书馆", "Libraries"],
              ["centre", "fa-person-swimming", "社区中心", "Community centres"],
            ].filter(([k]) => c.facilities?.[k]?.length).map(([k, icon, zh, en]) => (
              <div key={k} className="cm-fac-group">
                <h3 className="cm-fac-title"><i className={`fa-solid ${icon}`} /> {t(zh, en)}</h3>
                <ul>
                  {c.facilities[k].map(([nzh, nen, mins]) => (
                    <li key={nen}>
                      <span translate="no">{t(nzh, nen)}</span>
                      <em>{t(`约 ${mins} 分钟`, `~${mins} min`)}</em>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="cm-note">{t("从社区中心开车、不堵车时的估算时间。", "Estimated drive times from the community centre, without traffic.")}</p>
          </div>
        </div>
      </section>

      {/* ── Everyday convenience ── */}
      <section className="hp-section cm-life-section">
        <div className="hp-inner">
          <p className="hp-eyebrow">{t("生活便利", "Getting around")}</p>
          <h2 className="hp-h2">{t("交通与购物", "Transit & shopping")}</h2>
          <div className="cm-life">
            <LifeCol t={t} icon="fa-train" title={t("GO 火车站", "GO stations")}
              rows={c.life.go.map(([n, m]) => [n, null, m])} />
            <LifeCol t={t} icon="fa-road" title={t("上高速", "Highways")}
              rows={c.life.hwy.map(([h, ramp, m]) => [`Hwy ${h}`, `@ ${ramp}`, m])} />
            <LifeCol t={t} icon="fa-basket-shopping" title={t("华人超市", "Asian supermarkets")}
              rows={c.life.grocery} />
            <LifeCol t={t} icon="fa-store" title={t("商场 / Plaza", "Malls & plazas")}
              rows={c.life.plaza.map(([n, m]) => [n, null, m])} />
          </div>
          <p className="cm-note">{t("从社区中心开车、不堵车时的估算时间。", "Estimated drive times from the community centre, without traffic.")}</p>
        </div>
      </section>

      {/* ── Market snapshot (city-level) ── */}
      <section className="hp-section">
        <div className="hp-inner">
          <p className="hp-eyebrow">{t("市场行情", "Market snapshot")}</p>
          <h2 className="hp-h2">{t(`${c.city[0]} ${PERIOD.zh}成交数据`, `${c.city[1]} · ${PERIOD.en}`)}</h2>
          <p className="cm-market-sub">
            {t(`${c.city[0]}全市数据（不是 ${c.zh} 单个社区），按房型统计。`,
               `City-wide ${c.city[1]} figures by home type (not ${c.en} alone).`)}
          </p>
          <div className="cm-trend-card">
            <CityTrendChart cityEn={c.city[1]} t={t} />
          </div>
          <div className="cm-table-wrap">
            <table className="cm-table">
              <thead>
                <tr>
                  <th>{t("房型", "Type")}</th>
                  <th>{t("中位价", "Median")}</th>
                  <th>{t(`比${PERIOD.prevZh}`, `vs ${PERIOD.prevEn}`)}</th>
                  <th>{t(`比${PERIOD.yoyZh}`, `vs ${PERIOD.yoyEn}`)}</th>
                  <th>{t("成交套数", "Sales")}</th>
                  <th>{t("成交价/挂牌价", "Avg SP/LP")}</th>
                  <th>{t("平均在市天数", "Avg LDOM")}</th>
                </tr>
              </thead>
              <tbody>
                {HOME_TYPES.map(([key, zh, en]) => {
                  const r = MARKET[c.city[1]][key];
                  const [sales, med, splp, dom] = r.cur;
                  return (
                    <tr key={key} className={key === "all" ? "cm-row-all" : ""}>
                      <td>{t(zh, en)}{sales < SMALL_SAMPLE && <sup className="cm-small">*</sup>}</td>
                      <td className="cm-num">{fmtPrice(med)}</td>
                      <td><Change v={pct(med, r.prev)} /></td>
                      <td><Change v={pct(med, r.yoy)} /></td>
                      <td className="cm-num">{sales}</td>
                      <td className="cm-num">{splp}%</td>
                      <td className="cm-num">{dom}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="cm-note">
            {t(`* 成交少于 ${SMALL_SAMPLE} 套，中位价波动大，仅供参考。数据来源：TRREB Market Watch（${PERIOD.zh}）。`,
               `* Fewer than ${SMALL_SAMPLE} sales; the median can swing widely. Source: TRREB Market Watch (${PERIOD.en}).`)}
          </p>
        </div>
      </section>

      {/* ── Listings in this community ── */}
      <section className="hp-section cm-listings-section">
        <div className="hp-inner">
          <div className="cm-listings-head">
            <div>
              <p className="hp-eyebrow">{t("在售房源", "For sale & lease")}</p>
              <h2 className="hp-h2">{t(`${c.zh} 的房源`, `Homes in ${c.en}`)}</h2>
            </div>
            <Link to={mapUrlFor(c)} className="hp-link-arrow">{t("在地图上查看", "View on map")} <i className="fa-solid fa-arrow-right" /></Link>
          </div>
          {listings === null ? (
            <p className="cm-note">{t("加载中…", "Loading…")}</p>
          ) : listings.length === 0 ? (
            <p className="cm-empty">
              {t("这个社区目前没有我们推荐的在售房源。联系我们，第一时间获取新上市房源。",
                 "No featured listings in this community right now. Contact us to hear about new listings first.")}
            </p>
          ) : (
            <div className="cm-cards">
              {listings.map((l) => (
                <Link key={l.mls_number} to={`/listing/${l.mls_number}`} className="cm-card">
                  {l.front_img ? <img src={l.front_img} alt="" loading="lazy" /> : <div className="cm-card-noimg" />}
                  <div className="cm-card-body">
                    <div className="cm-card-price">{fmtPrice(l.price)}</div>
                    <div className="cm-card-meta">{l.bed || "?"} {t("卧", "bd")} · {l.bath || "?"} {t("卫", "ba")}{l.sqft ? ` · ${l.sqft} sqft` : ""}</div>
                    <div className="cm-card-addr">{[l.street, l.city].filter(Boolean).join(", ")}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="hp-band">
        <div className="hp-inner hp-band-inner">
          <div>
            <p className="hp-eyebrow">{t("咨询", "Talk to us")}</p>
            <h2 className="hp-band-title">{t(`想了解 ${c.zh} 的更多情况？`, `Thinking about ${c.en}?`)}</h2>
            <p className="cm-band-sub">{t("我们熟悉这个社区的每条街，帮您分析价格、学区和升值潜力。", "We know these streets well and can walk you through prices, schools and growth potential.")}</p>
          </div>
          <a href={CALENDLY_URL} {...ext} className="hp-btn hp-btn-solid hp-btn-lg">{t("预约咨询", "Book a consultation")} <i className="fa-solid fa-arrow-right" /></a>
        </div>
      </section>

      {/* ── Other communities ── */}
      <section className="hp-section">
        <div className="hp-inner">
          <p className="hp-eyebrow">{t("其他重点社区", "More communities")}</p>
          <div className="hp-areas cm-others">
            {others.map((o) => (
              <Link key={o.slug} to={`/community/${o.slug}`} className="hp-area">
                <span className="hp-area-tag">{tr(o.city)}</span>
                <span className="hp-area-name">{t(o.zh, o.en)}</span>
                <span className="hp-area-en">{o.zh !== o.en ? t(o.en, o.zh) : ""}</span>
                <i className="fa-solid fa-arrow-right hp-area-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
