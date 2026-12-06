"""School catchment boundaries + school locations for the map's school layer.

Proxies the two York Region school boards' public ArcGIS services, normalises
features to GeoJSON (polygons: {name}; points: {name, address, school: true})
and caches the result in memory for a day (boundaries change once a year).
"""
import json
import os
import re
import time

import requests
from flask import Blueprint, jsonify

school_routes = Blueprint("schools", __name__)

_YRDSB = "https://services.arcgis.com/RFHWU0rfXmpzrbn0/arcgis/rest/services/FullLayers_ForOnline/FeatureServer/33/query"
_YCDSB = "https://locator.ycdsb.ca/arcgis/rest/services/Locator/School_Locator_Map/MapServer/{layer}/query"

# layer key -> (url, where, name field)
_LAYERS = {
    "public-elem": (_YRDSB, "PANEL='Elementary' AND PROGRAM='Regular Track'", "SCHOOLNAME"),
    "public-sec": (_YRDSB, "PANEL='Secondary' AND PROGRAM='Regular Track'", "SCHOOLNAME"),
    "catholic-elem": (_YCDSB.format(layer=1), "1=1", "ARCGISADMIN.Bndry_Elementary.SCHNAME"),
    "catholic-sec": (_YCDSB.format(layer=5), "1=1", "ARCGISADMIN.Bndry_Secondary.SCHNAME"),
}

_YRDSB_PTS = "https://services.arcgis.com/RFHWU0rfXmpzrbn0/arcgis/rest/services/pubsch/FeatureServer/0/query"
# layer key -> (url, where, name field, address field) for school locations
_POINTS = {
    "public-elem": (_YRDSB_PTS, "PANEL='Elem'", "SCH_NAME", "ADDRESS"),
    "public-sec": (_YRDSB_PTS, "PANEL='Sec'", "SCH_NAME", "ADDRESS"),
    "catholic-elem": (_YCDSB.format(layer=0), "1=1", "SCHNAME", "SCHADDR"),
    "catholic-sec": (_YCDSB.format(layer=4), "1=1", "SCHNAME", "SCHADDR"),
}

# YCDSB boundary data stores names upper-case without the type suffix; map
# them to the board directory's spelling (scraped from ycdsb.ca/schools, Dec 2026).
_YCDSB_NAMES = {
    'ALLSAINTS': 'All Saints CES',
    'BLESSEDCHIARABADANO': 'Blessed Chiara Badano CES',
    'BLESSEDTRINITY': 'Blessed Trinity CES',
    'CANADIANMARTYRS': 'Canadian Martyrs CES',
    'CARDINALCARTER': 'Cardinal Carter CHS',
    'CHRISTTHEKING': 'Christ the King CES',
    'CORPUSCHRISTI': 'Corpus Christi CES',
    'DIVINEMERCY': 'Divine Mercy CES',
    'FATHERBRESSANI': 'Father Bressani CHS',
    'FATHERFREDERICKMCGINN': 'Father Frederick McGinn CES',
    'FATHERHENRIJMNOUWEN': 'Father Henri J.M. Nouwen CES',
    'FATHERHENRINOUWEN': 'Father Henri Nouwen CES',
    'FATHERJOHNKELLY': 'Father John Kelly CES',
    'FATHERMICHAELMCGIVNEY': 'Father Michael McGivney CA',
    'GOODSHEPHERD': 'Good Shepherd CES',
    'GUARDIANANGELS': 'Guardian Angels CES',
    'HOLYCROSS': 'Holy Cross CA',
    'HOLYJUBILEE': 'Holy Jubilee CES',
    'HOLYNAME': 'Holy Name CES',
    'HOLYSPIRIT': 'Holy Spirit CES',
    'IMMACULATECONCEPTION': 'Immaculate Conception CES',
    'LIGHTOFCHRIST': 'Light of Christ CES',
    'NOTREDAME': 'Notre Dame CES',
    'OURLADYHELPOFCHRISTIANS': 'Our Lady Help of Christians CES',
    'OURLADYOFFATIMA': 'Our Lady of Fatima CES',
    'OURLADYOFGOODCOUNSEL': 'Our Lady of Good Counsel CES',
    'OURLADYOFGRACE': 'Our Lady of Grace CES',
    'OURLADYOFHOPE': 'Our Lady of Hope CES',
    'OURLADYOFTHEANNUNCIATION': 'Our Lady of the Annunciation CES',
    'OURLADYOFTHELAKE': 'Our Lady of the Lake CA',
    'OURLADYOFTHEROSARY': 'Our Lady of the Rosary CES',
    'OURLADYQUEENOFTHEWORLD': 'Our Lady Queen of the World CA',
    'POPEFRANCIS': 'Pope Francis CES',
    'PRINCEOFPEACE': 'Prince of Peace CES',
    'SACREDHEART': 'Sacred Heart CHS',
    'SANLORENZORUIZ': 'San Lorenzo Ruiz CES',
    'SANMARCO': 'San Marco CES',
    'SIRRICHARDWSCOTT': 'Sir Richard W. Scott CES',
    'STAGNESOFASSISI': 'St. Agnes of Assisi CES',
    'STANDREW': 'St. Andrew CES',
    'STANGELAMERICI': 'St. Angela Merici CES',
    'STANNE': 'St. Anne CES',
    'STANTHONY': 'St. Anthony CES',
    'STAUGUSTINE': 'St. Augustine CHS',
    'STBENEDICT': 'St. Benedict CES',
    'STBERNADETTE': 'St. Bernadette CES',
    'STBRENDAN': 'St. Brendan CES',
    'STBRIGID': 'St. Brigid CES',
    'STBROTHERANDRE': 'St. Brother André CHS',
    'STCATHERINEOFSIENA': 'St. Catherine of Siena CES',
    'STCECILIA': 'St. Cecilia CES',
    'STCHARLESGARNIER': 'St. Charles Garnier CES',
    'STCLARE': 'St. Clare CES',
    'STCLEMENT': 'St. Clement CES',
    'STDAVID': 'St. David CES',
    'STEDWARD': 'St. Edward CES',
    'STELIZABETH': 'St. Elizabeth CHS',
    'STELIZABETHSETON': 'St. Elizabeth Seton CES',
    'STEMILY': 'St. Emily CES',
    'STFRANCISXAVIER': 'St. Francis Xavier CES',
    'STGABRIELTHEARCHANGEL': 'St. Gabriel the Archangel CES',
    'STGIOVANNIBATTISTASCALABRINI': 'St. Giovanni Battista Scalabrini CES',
    'STGREGORYTHEGREAT': 'St. Gregory the Great CA',
    'STGREGORYTHEGREATACADEMY': 'St. Gregory the Great Academy',
    'STJAMES': 'St. James CES',
    'STJEANDEBREBEUF': 'St. Jean de Brebeuf CHS',
    'STJEROME': 'St. Jerome CES',
    'STJOANOFARC': 'St. Joan of Arc CHS',
    'STJOHNBOSCO': 'St. John Bosco CES',
    'STJOHNCHRYSOSTOM': 'St. John Chrysostom CES',
    'STJOHNPAULII': 'St. John Paul II CES',
    'STJOHNXXIII': 'St. John XXIII CES',
    'STJOSEPHAURORA': 'St. Joseph (Aurora) CES',
    'STJOSEPHMARKHAM': 'St. Joseph (Markham) CES',
    'STJOSEPHRICHMONDHILL': 'St. Joseph (Richmond Hill) CES',
    'STJOSEPHTHEWORKER': 'St. Joseph the Worker CES',
    'STJULIABILLIART': 'St. Julia Billiart CES',
    'STJUSTINMARTYR': 'St. Justin Martyr CES',
    'STKATERITEKAKWITHA': 'St. Kateri Tekakwitha CES',
    'STKATHARINEDREXEL': 'St. Katharine Drexel CHS',
    'STMARGARETMARY': 'St. Margaret Mary CES',
    'STMARGUERITEDYOUVILLE': 'St. Marguerite d’Youville CES',
    'STMARK': 'St. Mark CES',
    'STMARY': 'St. Mary CES',
    'STMARYIMMACULATE': 'St. Mary Immaculate CES',
    'STMARYOFTHEANGELS': 'St. Mary of the Angels CES',
    'STMATTHEW': 'St. Matthew CES',
    'STMAXIMILIANKOLBE': 'St. Maximilian Kolbe CHS',
    'STMICHAEL': 'St. Michael CA',
    'STMICHAELACADEMY': 'St. Michael Catholic Academy',
    'STMICHAELTHEARCHANGEL': 'St. Michael the Archangel CES',
    'STMONICA': 'St. Monica CES',
    'STNICHOLAS': 'St. Nicholas CES',
    'STPADREPIO': 'St. Padre Pio CES',
    'STPATRICKMARKHAM': 'St. Patrick (Markham) CES',
    'STPATRICKSCHOMBERG': 'St. Patrick (Schomberg) CES',
    'STPAUL': 'St. Paul CES',
    'STPETER': 'St. Peter CES',
    'STRAPHAELTHEARCHANGEL': 'St. Raphael the Archangel CES',
    'STRENEGOUPILSTLUKE': 'St. René Goupil – St. Luke CES',
    'STROBERT': 'St. Robert CHS',
    'STSTEPHEN': 'St. Stephen CES',
    'STTHERESAOFLISIEUX': 'St. Theresa of Lisieux CHS',
    'STTHOMASAQUINAS': 'St. Thomas Aquinas CES',
    'STVERONICA': 'St. Veronica CES',
}


def _ycdsb_name(raw, layer_key):
    k = re.sub(r"[^A-Z0-9]", "", raw.upper().replace("É", "E"))
    if k in _YCDSB_NAMES:
        return _YCDSB_NAMES[k]
    if "HOLDING" in k:
        return raw.replace(" Holding Area", "") + " (holding area)"
    return raw.title() + (" CES" if layer_key.endswith("elem") else " CHS")


# Fraser Institute overall ratings (out of 10), keyed by the school names used above.
with open(os.path.join(os.path.dirname(__file__), "..", "data", "fraser_ratings.json"), encoding="utf-8") as _f:
    _RATINGS = json.load(_f)["ratings"]

_TTL = 24 * 3600
_cache = {}  # key -> (fetched_at, geojson)


def _fetch(key):
    url, where, name_field = _LAYERS[key]
    params = {
        "where": where,
        "outFields": name_field,
        "outSR": 4326,
        "maxAllowableOffset": 0.0002,   # ~20 m simplification keeps the payload small
        "geometryPrecision": 5,
        "f": "geojson",
    }
    r = requests.get(url, params=params, timeout=30)
    r.raise_for_status()
    data = r.json()
    features = []
    for f in data.get("features", []):
        if not f.get("geometry"):
            continue
        name = (f.get("properties") or {}).get(name_field) or ""
        if key.startswith("catholic"):
            name = _ycdsb_name(name, key)
        features.append({"type": "Feature", "geometry": f["geometry"],
                         "properties": {"name": name, "rating": _RATINGS.get(name)}})

    url, where, name_field, addr_field = _POINTS[key]
    r = requests.get(url, params={"where": where, "outFields": f"{name_field},{addr_field}",
                                  "outSR": 4326, "geometryPrecision": 5, "f": "geojson"}, timeout=30)
    r.raise_for_status()
    for f in r.json().get("features", []):
        if not f.get("geometry"):
            continue
        props = f.get("properties") or {}
        name = props.get(name_field) or ""
        if key.startswith("catholic"):
            name = _ycdsb_name(name, key)
        features.append({"type": "Feature", "geometry": f["geometry"],
                         "properties": {"name": name, "address": props.get(addr_field) or "", "school": True,
                                        "rating": _RATINGS.get(name)}})
    return {"type": "FeatureCollection", "features": features}


@school_routes.route("/boundaries/<key>", methods=["GET"])
def boundaries(key):
    if key not in _LAYERS:
        return jsonify({"error": "unknown layer"}), 404
    hit = _cache.get(key)
    if hit and time.time() - hit[0] < _TTL:
        data = hit[1]
    else:
        try:
            data = _fetch(key)
            _cache[key] = (time.time(), data)
        except Exception as e:  # serve stale data rather than nothing
            if hit:
                data = hit[1]
            else:
                return jsonify({"error": f"boundary service unavailable: {e}"}), 502
    resp = jsonify(data)
    resp.headers["Cache-Control"] = "public, max-age=86400"
    return resp
