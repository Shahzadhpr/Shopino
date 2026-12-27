import { useEffect } from "react";
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Pin icon as inline SVG so no marker image assets are needed.
const pinIcon = L.divIcon({
  className: "",
  html: '<div style="width:26px;height:26px;border-radius:50% 50% 50% 0;background:#2563eb;transform:rotate(-45deg);border:3px solid #fff;box-shadow:0 2px 8px rgba(37,99,235,.5)"></div>',
  iconSize: [26, 26],
  iconAnchor: [13, 24],
});

// Report map clicks as the chosen delivery coordinates.
const ClickHandler = ({ onPick }) => {
  useMapEvents({
    click: (event) => onPick({ lat: event.latlng.lat, lng: event.latlng.lng }),
  });
  return null;
};

// Recenter the map when coordinates arrive from geolocation.
const Recenter = ({ coordinates }) => {
  const map = useMap();
  useEffect(() => {
    if (coordinates) map.setView([coordinates.lat, coordinates.lng], Math.max(map.getZoom(), 13));
  }, [coordinates, map]);
  return null;
};

// Delivery location picker: click the map to drop the pin.
const LocationPicker = ({ coordinates, onPick }) => (
  <div className="overflow-hidden rounded-xl border border-sky-100">
    <MapContainer
      center={coordinates ? [coordinates.lat, coordinates.lng] : [35.6892, 51.389]}
      zoom={coordinates ? 13 : 11}
      scrollWheelZoom={false}
      className="z-0 h-56 w-full"
      aria-label="نقشه انتخاب موقعیت تحویل"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClickHandler onPick={onPick} />
      <Recenter coordinates={coordinates} />
      {coordinates ? <Marker position={[coordinates.lat, coordinates.lng]} icon={pinIcon} /> : null}
    </MapContainer>
  </div>
);

export default LocationPicker;
