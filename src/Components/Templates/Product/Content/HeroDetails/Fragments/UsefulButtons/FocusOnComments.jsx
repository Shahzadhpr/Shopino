import { FaComment } from "react-icons/fa6";
import Tooltip from "@/Components/Ui/Tooltip";

// Smooth-scroll to the comments section and move focus there for a11y.
const FocusOnComments = () => {
  const scrollToComments = () => {
    const section = document.getElementById("product-comments");
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    section.focus({ preventScroll: true });
  };

  return (
    <Tooltip text="نظرات کاربران">
      <button
        type="button"
        aria-label="رفتن به نظرات کاربران"
        onClick={scrollToComments}
        className="flex size-9 items-center justify-center rounded-lg border border-sky-200 bg-white text-sky-600 transition hover:border-sky-400 hover:text-blue-600"
      >
        <FaComment />
      </button>
    </Tooltip>
  );
};

export default FocusOnComments;
