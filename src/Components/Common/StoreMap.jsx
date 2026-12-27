import { useEffect, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { toast } from "sonner";
import { TbCurrentLocation, TbExternalLink } from "react-icons/tb";

import { distanceKm, formatDistance } from "@/lib/geo";

// Store pin (existing footer address: Tehran, Valiasr St.) as inline SVG.
export const STORE_LOCATION = { lat: 35.7219, lng: 51.409 };
export const STORE_ADDRESS = "تهران، خیابان ولیعصر، پلاک ۱۲۳";

const makePin = (color) =>
  L.divIcon({
    className: "",
    html: `<div style="width:26px;height:26px;border-radius:50% 50% 50% 0;background:${color};transform:rotate(-45deg);border:3px solid #fff;box-shadow:0 2px 8px rgba(37,99,235,.5)"></div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 24],
  });
const storeIcon = makePin("#2563eb");
const userIcon = makePin("#0ea5e9");

// Fit both pins in view once the user shares their location.
const FitBounds = ({ userLocation }) => {
  const map = useMap();
  useEffect(() => {
    if (userLocation) {
      map.fitBounds(
        [
          [STORE_LOCATION.lat, STORE_LOCATION.lng],
          [userLocation.lat, userLocation.lng],
        ],
        { padding: [40, 40] },
      );
    }
  }, [userLocation, map]);
  return null;
};

// Read-only store map with optional user location + distance.
const StoreMap = ({ heightClass = "h-72" }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [locating, setLocating] = useState(false);
  const distance = userLocation ? distanceKm(userLocation, STORE_LOCATION) : null;

  // Ask the browser for the user's position; never store or send it anywhere.
  const locateMe = () => {
    if (!navigator.geolocation) {
      toast.error("مرورگر شما مکان‌یابی را پشتیبانی نمی‌کند");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
        setLocating(false);
      },
      () => {
        setLocating(false);
        toast.error("دسترسی به موقعیت شما ممکن نشد؛ مجوز مکان را بررسی کنید");
      },
      { timeout: 10000, maximumAge: 60000 },
    );
  };

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl border border-sky-100 shadow-sm">
        <MapContainer
          center={[STORE_LOCATION.lat, STORE_LOCATION.lng]}
          zoom={14}
          scrollWheelZoom={false}
          className={`z-0 w-full ${heightClass}`}
          aria-label="نقشه موقعیت فروشگاه شاپینو"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[STORE_LOCATION.lat, STORE_LOCATION.lng]} icon={storeIcon}>
            <Popup>فروشگاه شاپینو — {STORE_ADDRESS}</Popup>
          </Marker>
          {userLocation ? (
            <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
              <Popup>موقعیت شما</Popup>
            </Marker>
          ) : null}
          <FitBounds userLocation={userLocation} />
        </MapContainer>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <button
          type="button"
          onClick={locateMe}
          disabled={locating}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 font-medium text-white duration-150 hover:bg-blue-700 disabled:opacity-60"
        >
          <TbCurrentLocation aria-hidden="true" className="text-lg" />
          {locating ? "در حال مکان‌یابی…" : "موقعیت من کجاست؟"}
        </button>
        <a
          href={`https://www.openstreetmap.org/?mlat=${STORE_LOCATION.lat}&mlon=${STORE_LOCATION.lng}#map=15/${STORE_LOCATION.lat}/${STORE_LOCATION.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 font-medium text-blue-600 hover:underline"
        >
          مسیریابی در نقشه
          <TbExternalLink aria-hidden="true" />
        </a>
        {distance != null ? (
          <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-blue-700">
            فاصله شما تا فروشگاه: {formatDistance(distance)}
          </span>
        ) : null}
      </div>
    </div>
  );
};

export default StoreMap;
