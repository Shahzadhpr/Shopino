import { useState } from "react";
import { FaCheck, FaShare } from "react-icons/fa6";
import { toast } from "sonner";
import Tooltip from "@/Components/Ui/Tooltip";

// Share the product: native share sheet when available, clipboard otherwise.
const CopyUrl = ({ title = "" }) => {
  const [copied, setCopied] = useState(false);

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
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // User dismissed the share sheet; that is not an error.
      if (err?.name !== "AbortError") toast.error("اشتراک‌گذاری ناموفق بود");
    }
  };

  return (
    <Tooltip text={copied ? "با موفقیت کپی شد" : "اشتراک گذاری"}>
      <button
        type="button"
        aria-label="اشتراک گذاری محصول"
        onClick={share}
        className="flex size-9 items-center justify-center rounded-lg border border-sky-200 bg-white text-slate-600 transition hover:border-sky-400 hover:text-blue-600"
      >
        {copied ? <FaCheck className="text-emerald-500" /> : <FaShare />}
      </button>
    </Tooltip>
  );
};

export default CopyUrl;
