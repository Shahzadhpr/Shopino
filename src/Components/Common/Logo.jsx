import { useId } from "react";

// Shopino logo: teal tile, white shopping bag, coral S curve and shine dot.
// Unique gradient id per instance: a shared id breaks when the first copy
// sits inside a display:none subtree (mobile panel header vs sidebar).
export const LogoMark = ({ className = "size-10" }) => {
  const gradientId = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
  <svg viewBox="0 0 48 48" className={className} role="img" aria-label="شاپینو">
    <defs>
      <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#12836f" />
        <stop offset="100%" stopColor="#0a5c54" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="13" fill={`url(#${gradientId})`} />
    <path
      d="M19.5 20v-2.6a4.5 4.5 0 0 1 9 0V20"
      fill="none"
      stroke="#ffffff"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M14.8 20h18.4l-1.5 14.4a3.2 3.2 0 0 1-3.2 2.9h-9a3.2 3.2 0 0 1-3.2-2.9Z"
      fill="#ffffff"
    />
    <path
      d="M27.6 25.2c-.8-1.2-2-1.9-3.5-1.9-1.9 0-3.2 1-3.2 2.4 0 3.3 6.8 1.8 6.8 4.9 0 1.5-1.5 2.6-3.7 2.6-1.7 0-3.1-.8-3.9-2.1"
      fill="none"
      stroke="#ff6b4a"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <circle cx="35.5" cy="12.5" r="2.3" fill="#ff6b4a" />
    <circle cx="39.5" cy="17.5" r="1.2" fill="#ffc9b8" />
  </svg>
  );
};

// Logo with wordmark; tone="light" is for dark surfaces such as the footer band.
const Logo = ({ tone = "dark", markClassName = "size-10", showTagline = true }) => (
  <span className="flex items-center gap-2.5">
    <LogoMark className={markClassName} />
    <span className="flex flex-col leading-none">
      <span className={`text-xl font-bold tracking-tight ${tone === "light" ? "text-white" : "text-ink"}`}>
        شاپینو
      </span>
      {showTagline ? (
        <span className={`mt-1 text-[11px] font-medium ${tone === "light" ? "text-white/60" : "text-muted"}`}>
          فروشگاه چندفروشنده
        </span>
      ) : null}
    </span>
  </span>
);

export default Logo;
