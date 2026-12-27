// Great-circle distance in kilometres between two { lat, lng } points.
export const distanceKm = (a, b) => {
  if (!a || !b) return null;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
};

// Format a distance for Persian UI (metres under 1 km).
export const formatDistance = (km) => {
  if (km == null || Number.isNaN(km)) return "";
  if (km < 1) return `${Math.round(km * 1000).toLocaleString("fa-IR")} متر`;
  return `${km.toLocaleString("fa-IR", { maximumFractionDigits: 1 })} کیلومتر`;
};
