import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import apiFetch from "../../utils/apiFetch";
import setSeo from "../../utils/seo";
import { useT } from "../../utils/lang";
import COMMUNITIES, { mapUrlFor } from "../../data/communities";
import "../../css/home.css";
import "../../css/community.css";

const CALENDLY_URL = "https://calendly.com/julie-li-realtor/";
const ext = { target: "_blank", rel: "noopener noreferrer" };
const fmtPrice = (p) => (p ? `$${Number(p).toLocaleString("en-CA")}` : "");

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
              <h3 className="cm-block-title">{t("周边学校", "Nearby schools")}</h3>
              <ul className="cm-schools">{c.schools.map((s) => <li key={s}>{s}</li>)}</ul>
              <p className="cm-note">
                {t("学区边界会调整，具体以 YRDSB 学区查询（School Locator）为准。",
                   "School boundaries change; confirm with the YRDSB School Locator.")}
              </p>
            </div>
          </div>
          <ol className="hp-reasons">
            {c.highlights.map(([title, text], i) => (
              <li key={title[1]} className="hp-reason">
                <span className="hp-reason-no">0{i + 1}</span>
                <div>
                  <h3 className="hp-reason-title">{tr(title)}</h3>
                  <p className="hp-reason-desc">{tr(text)}</p>
                </div>
              </li>
            ))}
          </ol>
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
