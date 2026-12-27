import { TbMessageCircle } from "react-icons/tb";

// Smooth-scroll to the comments section and move focus there for a11y.
const FocusOnComments = ({ count = 0 }) => {
  const scrollToComments = () => {
    const section = document.getElementById("product-comments");
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    section.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={scrollToComments}
      className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink-soft shadow-soft transition-colors hover:border-brand-300 hover:text-brand-700"
    >
      <TbMessageCircle className="text-base" aria-hidden="true" />
      دیدگاه‌ها
      {count ? <span className="rounded-full bg-brand-50 px-1.5 text-[11px] text-brand-700">{count.toLocaleString("fa-IR")}</span> : null}
    </button>
  );
};

export default FocusOnComments;
