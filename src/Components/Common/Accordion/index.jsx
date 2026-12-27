import AccordionItem from "./Item";

// Reusable accordion fed by [{ id, label, content }] options.
const Accordion = ({ options = [] }) => (
  <div className="w-full divide-y divide-sky-100 overflow-hidden rounded-2xl border border-sky-100 bg-white">
    {options.map((option, index) => (
      <AccordionItem key={option.id ?? index} {...option} defaultOpen={index === 0} />
    ))}
  </div>
);

export default Accordion;
