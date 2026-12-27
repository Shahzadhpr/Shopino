import clsx from "clsx";
import { useEffect } from "react";
import { TbX } from "react-icons/tb";

// Slide-over panel (mobile admin nav); closes on overlay click or Escape.
const Drawer = ({ children, title, className = "", isOpen = false, onClose }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={clsx(
        "fixed inset-0 z-50 transition-opacity duration-300",
        isOpen ? "visible opacity-100" : "invisible opacity-0",
      )}
      aria-hidden={!isOpen}>
      <button
        type="button"
        aria-label="بستن منو"
        tabIndex={isOpen ? 0 : -1}
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-slate-900/40"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title || "منو"}
        className={clsx(
          "absolute inset-y-0 right-0 flex w-full max-w-xs flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full",
          className,
        )}>
        {title && (
          <div className="flex items-center justify-between border-b border-sky-100 p-4">
            <p className="font-bold text-slate-800">{title}</p>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن"
              className="rounded-lg p-1 text-slate-500 hover:bg-sky-50 hover:text-blue-700">
              <TbX className="size-6" />
            </button>
          </div>
        )}
        <div className="flex-1 p-4">{children}</div>
      </div>
    </div>
  );
};

export default Drawer;
