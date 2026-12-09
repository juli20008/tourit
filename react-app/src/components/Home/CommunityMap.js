import React, { useEffect, useRef, useState } from "react";
import { Link, useHistory } from "react-router-dom";
import { Loader } from "@googlemaps/js-api-loader";
import COMMUNITIES from "../../data/communities";

// Featured communities on a real map. Boundaries are TRREB's own community
// layer (same tiles the map search uses); each featured community gets a
// clickable label at its centre. The list beside the map highlights in sync.

const TRREB_TILES = "https://www.torontomls.net/BingCommunitiesMap/BingMapData/Layer_Communities";
const quadKey = (x, y, z) => {
  let k = "";
  for (let i = z; i > 0; i--) {
    const m = 1 << (i - 1);
    k += String((x & m ? 1 : 0) + (y & m ? 2 : 0));
  }
  return k;
};
const MUTED = [
  { elementType: "geometry", stylers: [{ saturation: -80 }, { lightness: 10 }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
];

export default function CommunityMap({ t }) {
  const history = useHistory();
  const [hover, setHover] = useState(null);
  const [failed, setFailed] = useState(false);
  const mapDiv = useRef(null);
  const labels = useRef({});           // slug -> label element

  useEffect(() => {
    let cancelled = false;
    const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;
    if (!apiKey) { setFailed(true); return undefined; }
    new Loader({ apiKey, version: "weekly", libraries: ["geometry", "places"] }).load().then(() => {
      if (cancelled || !mapDiv.current) return;
      const gm = window.google.maps;
      const map = new gm.Map(mapDiv.current, {
        center: { lat: 43.878, lng: -79.36 }, zoom: window.innerWidth < 700 ? 11 : 12,
        disableDefaultUI: true, zoomControl: true, gestureHandling: "cooperative", styles: MUTED,
      });
      map.overlayMapTypes.push(new gm.ImageMapType({
        getTileUrl: (c, z) => `${TRREB_TILES}/${quadKey(c.x, c.y, z)}.png`,
        tileSize: new gm.Size(256, 256), opacity: 0.75, name: "TRREB communities",
      }));

      class Label extends gm.OverlayView {
        constructor(c) { super(); this.c = c; }
        onAdd() {
          const el = document.createElement("button");
          el.className = "cmap-pin";
          el.setAttribute("translate", "no");
          el.textContent = t(this.c.zh, this.c.en);
          el.onclick = () => history.push(`/community/${this.c.slug}`);
          el.onmouseenter = () => setHover(this.c.slug);
          el.onmouseleave = () => setHover(null);
          labels.current[this.c.slug] = el;
          this.el = el;
          this.getPanes().overlayMouseTarget.appendChild(el);
        }
        draw() {
          const p = this.getProjection().fromLatLngToDivPixel(new gm.LatLng(this.c.center[0], this.c.center[1]));
          if (p && this.el) { this.el.style.left = `${p.x}px`; this.el.style.top = `${p.y}px`; }
        }
        onRemove() { this.el?.remove(); }
      }
      COMMUNITIES.forEach((c) => new Label(c).setMap(map));
    }).catch(() => setFailed(true));
    return () => { cancelled = true; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep map labels in sync with list hover
  useEffect(() => {
    Object.entries(labels.current).forEach(([slug, el]) => el.classList.toggle("on", slug === hover));
  }, [hover]);

  return (
    <div className="cmap">
      <div className="cmap-map">
        <div ref={mapDiv} className="cmap-gmap">
          {failed && <div className="cmap-fallback">{t("地图加载失败，请使用右侧列表。", "Map unavailable — use the list.")}</div>}
        </div>
        <p className="cmap-note">{t("社区边界为 TRREB 社区划分。点击社区名称查看介绍。", "Boundaries: TRREB communities. Click a name to open its guide.")}</p>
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
