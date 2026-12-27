// Shared themed Leaflet pin + tiles so every map matches the v2 palette.

// Soft, light basemap tiles that sit well under teal/coral pins.
export const MAP_TILE_URL = "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";
export const MAP_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>';

// Teardrop pin with a white core and soft pulse ring (store teal, user coral).
export const makeThemedPin = (L, variant = "store") => {
  const gradient =
    variant === "user"
      ? "linear-gradient(145deg,#ff8a6b,#f04e2c)"
      : "linear-gradient(145deg,#269684,#0b5e57)";
  const shadow = variant === "user" ? "rgba(240,78,44,.45)" : "rgba(15,118,110,.45)";
  return L.divIcon({
    className: "shopino-map-pin",
    html: `<span class="shopino-pin-pulse" style="background:${shadow}"></span><span class="shopino-pin-body" style="background:${gradient};box-shadow:0 10px 22px ${shadow}"><span class="shopino-pin-core"></span></span>`,
    iconSize: [38, 46],
    iconAnchor: [19, 44],
    popupAnchor: [0, -42],
  });
};
