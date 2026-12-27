import clsx from "clsx";

// Footer strip for modal actions (cancel/confirm row).
export const ModalFooter = ({ children, className = "" }) => (
  <div className={clsx("flex shrink-0 items-center justify-end gap-2 border-t border-sky-100 bg-sky-50/60 px-6 py-4", className)}>
    {children}
  </div>
);

export default ModalFooter;
