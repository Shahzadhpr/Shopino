import { useId, useState } from "react";
import { BiChevronDown } from "react-icons/bi";

// Accessible accordion row: a real button toggles a labelled region.
const AccordionItem = ({ label, content, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const regionId = useId();
  return (
    <div>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={regionId}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex min-h-14 w-full items-center justify-between gap-3 px-4 py-3 text-right text-sm font-bold duration-200 ${
          isOpen ? "bg-sky-50 text-blue-700" : "text-slate-700 hover:bg-sky-50/60"
        }`}
      >
        <span>{label}</span>
        <BiChevronDown aria-hidden="true" className={`shrink-0 text-2xl duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <div id={regionId} role="region" className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <p className="px-4 py-4 text-sm leading-7 text-slate-500">{content}</p>
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;
