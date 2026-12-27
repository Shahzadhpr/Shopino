import { useEffect, useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { TbMapPin } from "react-icons/tb";
import { MAP_ATTRIBUTION, MAP_TILE_URL, makeThemedPin } from "@/lib/mapTheme";

// Report map clicks as the chosen delivery coordinates.
const ClickHandler = ({ onPick }) => {
  useMapEvents({
    click: (event) => onPick({ lat: event.latlng.lat, lng: event.latlng.lng }),
  });
  return null;
};

// Fly to the selected city or the picked point when it changes.
const Recenter = ({ coordinates, center }) => {
  const map = useMap();
  useEffect(() => {
    if (coordinates) {
      map.flyTo([coordinates.lat, coordinates.lng], Math.max(map.getZoom(), 14), { duration: 0.7 });
    } else if (center) {
      map.flyTo([center.lat, center.lng], 12, { duration: 0.7 });
    }
  }, [coordinates, center, map]);
  return null;
};

// Themed delivery picker: click the map to drop the coral pin.
const LocationPicker = ({ coordinates, center, onPick }) => {
  const pinIcon = useMemo(() => makeThemedPin(L, "user"), []);
  const initial = coordinates ?? center ?? { lat: 35.6892, lng: 51.389 };
  return (
    <div className="shopino-map relative overflow-hidden rounded-3xl border border-line shadow-soft">
      <span className="pointer-events-none absolute top-3 right-3 z-[500] flex items-center gap-1.5 rounded-full bg-white/90 py-1.5 pr-2.5 pl-3.5 text-xs font-semibold text-ink shadow-soft backdrop-blur">
        <span className="flex size-6 items-center justify-center rounded-full bg-accent-500 text-white">
          <TbMapPin aria-hidden="true" />
        </span>
        {coordinates ? "موقعیت تحویل مشخص شد" : "روی نقشه کلیک کنید"}
      </span>
      <MapContainer
        center={[initial.lat, initial.lng]}
        zoom={coordinates ? 14 : 12}
        scrollWheelZoom={false}
        className="z-0 h-60 w-full"
        aria-label="نقشه انتخاب موقعیت تحویل"
      >
        <TileLayer attribution={MAP_ATTRIBUTION} url={MAP_TILE_URL} />
        <ClickHandler onPick={onPick} />
        <Recenter coordinates={coordinates} center={center} />
        {coordinates ? (
          <Marker position={[coordinates.lat, coordinates.lng]} icon={pinIcon}>
            <Popup>موقعیت تحویل سفارش</Popup>
          </Marker>
        ) : null}
      </MapContainer>
    </div>
  );
};

export default LocationPicker;
