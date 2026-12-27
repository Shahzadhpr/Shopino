import { useRef, useState } from "react";
import AccordionItem from "./Item";

// Reusable accordion fed by [{ id, label, content }]; one row open by default.
const Accordion = ({ options = [], allowMultiple = false, defaultOpenIndex = 0 }) => {
  const [openIndexes, setOpenIndexes] = useState(() =>
    defaultOpenIndex >= 0 && defaultOpenIndex < options.length ? [defaultOpenIndex] : [],
  );
  const buttonRefs = useRef([]);

  const toggle = (index) =>
    setOpenIndexes((prev) => {
      if (prev.includes(index)) return prev.filter((i) => i !== index);
      return allowMultiple ? [...prev, index] : [index];
    });

  // Arrow/Home/End keys move focus between headers (WAI-ARIA accordion pattern).
  const handleKeyDown = (event, index) => {
    const last = options.length - 1;
    const targets = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    buttonRefs.current[targets[event.key]]?.focus();
  };

  return (
    <div className="w-full space-y-3">
      {options.map((option, index) => (
        <AccordionItem
          key={option.id ?? index}
          ref={(el) => {
            buttonRefs.current[index] = el;
          }}
          label={option.label}
          content={option.content}
          isOpen={openIndexes.includes(index)}
          onToggle={() => toggle(index)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        />
      ))}
    </div>
  );
};

export default Accordion;
