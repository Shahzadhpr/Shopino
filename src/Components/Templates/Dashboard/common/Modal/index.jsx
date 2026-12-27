import clsx from "clsx";
import { useEffect } from "react";
import { TbX } from "react-icons/tb";

// Centered dialog shared by admin confirmations and forms.
const Modal = ({ children, title, className = "", isOpen = false, onClose }) => {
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="بستن پنجره"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-slate-900/50"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title || "پنجره"}
        className={clsx(
          "relative flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl",
          className,
        )}>
        {title && (
          <div className="flex shrink-0 items-center justify-between border-b border-sky-100 px-6 py-4">
            <h2 className="text-base font-bold text-slate-800">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن"
              className="rounded-lg p-1 text-slate-500 hover:bg-sky-50 hover:text-blue-700">
              <TbX className="size-6" />
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export const ModalContent = ({ children, className = "" }) => (
  <div className={clsx("px-6 py-4", className)}>{children}</div>
);

export default Modal;
