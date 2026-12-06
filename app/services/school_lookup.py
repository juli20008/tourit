"""Designated YRDSB public schools for a point, with Fraser ratings.

Used by the quick-video cover (bottom lines: 公立小学 / 公立高中 + score).
Queries the YRDSB public boundary service (same source as the map's school
layer); returns None for points outside York Region or on any error.
"""
import json
import os

import requests

_YRDSB = "https://services.arcgis.com/RFHWU0rfXmpzrbn0/arcgis/rest/services/FullLayers_ForOnline/FeatureServer/33/query"

with open(os.path.join(os.path.dirname(__file__), "..", "data", "fraser_ratings.json"), encoding="utf-8") as _f:
    _RATINGS = json.load(_f)["ratings"]


def designated_public_schools(lat, lng):
    """{"elem": (name, rating|None), "sec": (name, rating|None)} or None."""
    try:
        lat, lng = float(lat), float(lng)
    except (TypeError, ValueError):
        return None
    try:
        r = requests.get(_YRDSB, params={
            "geometry": f"{lng},{lat}", "geometryType": "esriGeometryPoint", "inSR": 4326,
            "spatialRel": "esriSpatialRelIntersects", "outFields": "SCHOOLNAME,PANEL,PROGRAM",
            "where": "PROGRAM='Regular Track' AND PANEL IN ('Elementary','Secondary')",
            "returnGeometry": "false", "f": "json",
        }, timeout=15)
        r.raise_for_status()
        out = {}
        for f in r.json().get("features", []):
            a = f.get("attributes") or {}
            key = "elem" if a.get("PANEL") == "Elementary" else "sec"
            name = a.get("SCHOOLNAME")
            if name and key not in out:
                out[key] = (name, _RATINGS.get(name))
        return out or None
    except Exception as e:
        print(f"[schools] lookup failed for {lat},{lng}: {e}")
        return None
