import { useEffect, useState } from "react";
import { TbArrowUp } from "react-icons/tb";

// Floating back-to-top button: appears after scrolling, smooth + accessible.
const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  // Track scroll depth for visibility and the progress ring.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(window.scrollY > 600);
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth scroll unless the user prefers reduced motion.
  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  const ring = 2 * Math.PI * 21;
  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="برگشت به بالای صفحه"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-24 left-4 z-40 flex size-12 items-center justify-center rounded-full bg-brand-700 text-white shadow-pop transition-all duration-300 hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:left-6 lg:bottom-8 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="none" stroke="rgb(255 255 255 / 0.25)" strokeWidth="3" />
        <circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="#ff8a6b"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={ring}
          strokeDashoffset={ring * (1 - progress)}
        />
      </svg>
      <TbArrowUp aria-hidden="true" className="relative text-xl" />
    </button>
  );
};

export default BackToTop;
