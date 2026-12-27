import { useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { toast } from "sonner";
import { TbCurrentLocation, TbExternalLink, TbMapPin } from "react-icons/tb";

import { distanceKm, formatDistance } from "@/lib/geo";
import { MAP_ATTRIBUTION, MAP_TILE_URL, makeThemedPin } from "@/lib/mapTheme";

// Store location (footer address: Tehran, Valiasr St.).
export const STORE_LOCATION = { lat: 35.7219, lng: 51.409 };
export const STORE_ADDRESS = "تهران، خیابان ولیعصر، پلاک ۱۲۳";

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
        { padding: [48, 48] },
      );
    }
  }, [userLocation, map]);
  return null;
};

// Themed store map: soft tiles, custom pins, pill controls and popup.
const StoreMap = ({ heightClass = "h-72" }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [locating, setLocating] = useState(false);
  const distance = userLocation ? distanceKm(userLocation, STORE_LOCATION) : null;
  const storeIcon = useMemo(() => makeThemedPin(L, "store"), []);
  const userIcon = useMemo(() => makeThemedPin(L, "user"), []);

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
      <div className="shopino-map relative overflow-hidden rounded-3xl border border-line shadow-soft">
        <span className="pointer-events-none absolute top-3 right-3 z-[500] flex items-center gap-1.5 rounded-full bg-white/90 py-1.5 pr-2.5 pl-3.5 text-xs font-semibold text-ink shadow-soft backdrop-blur">
          <span className="flex size-6 items-center justify-center rounded-full bg-brand-600 text-white">
            <TbMapPin aria-hidden="true" />
          </span>
          فروشگاه مرکزی شاپینو
        </span>
        <MapContainer
          center={[STORE_LOCATION.lat, STORE_LOCATION.lng]}
          zoom={14}
          scrollWheelZoom={false}
          className={`z-0 w-full ${heightClass}`}
          aria-label="نقشه موقعیت فروشگاه شاپینو"
        >
          <TileLayer attribution={MAP_ATTRIBUTION} url={MAP_TILE_URL} />
          <Marker position={[STORE_LOCATION.lat, STORE_LOCATION.lng]} icon={storeIcon}>
            <Popup>
              <strong className="font-bold text-brand-700">فروشگاه شاپینو</strong>
              <br />
              {STORE_ADDRESS}
            </Popup>
          </Marker>
          {userLocation ? (
            <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
              <Popup>موقعیت شما</Popup>
            </Marker>
          ) : null}
          <FitBounds userLocation={userLocation} />
        </MapContainer>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 text-sm">
        <button
          type="button"
          onClick={locateMe}
          disabled={locating}
          className="flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-700 disabled:opacity-60"
        >
          <TbCurrentLocation aria-hidden="true" className="text-lg" />
          {locating ? "در حال مکان‌یابی…" : "موقعیت من کجاست؟"}
        </button>
        <a
          href={`https://www.openstreetmap.org/?mlat=${STORE_LOCATION.lat}&mlon=${STORE_LOCATION.lng}#map=15/${STORE_LOCATION.lat}/${STORE_LOCATION.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-brand-700 shadow-soft transition-colors hover:border-brand-300 hover:bg-brand-50"
        >
          مسیریابی در نقشه
          <TbExternalLink aria-hidden="true" />
        </a>
        {distance != null ? (
          <span className="rounded-full bg-accent-50 px-3.5 py-1.5 text-xs font-semibold text-accent-700">
            فاصله شما تا فروشگاه: {formatDistance(distance)}
          </span>
        ) : null}
      </div>
    </div>
  );
};

export default StoreMap;
