import { forwardRef, useId } from "react";
import { TbChevronDown } from "react-icons/tb";

// One accordion row: button header, rotating chevron, smooth height region.
const AccordionItem = forwardRef(({ label, content, isOpen, onToggle, onKeyDown }, ref) => {
  const uid = useId().replace(/:/g, "");
  const buttonId = `accordion-button-${uid}`;
  const regionId = `accordion-region-${uid}`;
  return (
    <div
      className={`overflow-hidden rounded-xl border bg-surface shadow-soft transition-colors duration-300 ${
        isOpen ? "border-brand-200" : "border-line"
      }`}
    >
      <h3>
        <button
          ref={ref}
          type="button"
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={regionId}
          onClick={onToggle}
          onKeyDown={onKeyDown}
          className={`flex min-h-14 w-full items-center rounded-xl justify-between gap-3 px-5 py-3.5 text-right text-sm font-bold transition-colors duration-200 ${
            isOpen ? "text-brand-700" : "text-ink hover:text-brand-700"
          }`}
        >
          <span>{label}</span>
          <span
            aria-hidden="true"
            className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
              isOpen ? "rotate-180 bg-brand-600 text-white" : "bg-brand-50 text-brand-700"
            }`}
          >
            <TbChevronDown className="text-lg" />
          </span>
        </button>
      </h3>
      <div
        id={regionId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out ${
          isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-5 pb-5 text-sm leading-8 text-muted">{content}</div>
        </div>
      </div>
    </div>
  );
});

AccordionItem.displayName = "AccordionItem";

export default AccordionItem;
