/** Build a single-line label from a Photon / OSM GeoJSON feature. */
export function formatPhotonFeatureLabel(feature) {
  const p = feature?.properties;
  if (!p || typeof p !== "object") return "";

  const parts = [];
  const streetLine = [p.housenumber, p.street].filter(Boolean).join(" ").trim();

  if (streetLine) {
    parts.push(streetLine);
  } else if (typeof p.name === "string" && p.name.trim()) {
    parts.push(p.name.trim());
  }

  const locality =
    p.city || p.town || p.village || p.district || p.locality || p.county;
  if (typeof locality === "string" && locality.trim()) {
    const soFar = parts.join(" ");
    if (!soFar.toLowerCase().includes(locality.toLowerCase())) {
      parts.push(locality.trim());
    }
  }

  if (typeof p.state === "string" && p.state.trim() && p.state !== locality) {
    parts.push(p.state.trim());
  }
  if (typeof p.postcode === "string" && p.postcode.trim()) {
    parts.push(p.postcode.trim());
  }
  if (typeof p.country === "string" && p.country.trim()) {
    parts.push(p.country.trim());
  }

  return parts.length ? parts.join(", ") : p.name ? String(p.name) : "";
}

export function photonFeatureKey(feature, index) {
  const coords = feature.geometry?.coordinates;
  const c = Array.isArray(coords) ? coords.join(",") : "";
  return `${feature.properties?.osm_id ?? "x"}-${feature.properties?.osm_type ?? ""}-${index}-${c}`;
}
