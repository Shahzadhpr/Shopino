import { useEffect, useRef, useState } from "react";
import { TbCheck, TbShare3 } from "react-icons/tb";
import { toast } from "sonner";

// Share the product: native share sheet when available, clipboard otherwise.
const CopyUrl = ({ title = "" }) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const share = async () => {
    // Only ever share this site's own URL, never an injected target.
    const url = `${window.location.origin}${window.location.pathname}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("لینک محصول کپی شد");
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // User dismissed the share sheet; that is not an error.
      if (err?.name !== "AbortError") toast.error("اشتراک‌گذاری ناموفق بود");
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink-soft shadow-soft transition-colors hover:border-brand-300 hover:text-brand-700"
    >
      {copied ? (
        <TbCheck className="text-base text-brand-600" aria-hidden="true" />
      ) : (
        <TbShare3 className="text-base" aria-hidden="true" />
      )}
      {copied ? "کپی شد" : "اشتراک‌گذاری"}
    </button>
  );
};

export default CopyUrl;
