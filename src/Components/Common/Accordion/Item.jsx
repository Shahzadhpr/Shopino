import { useState } from "react";
import { BiChevronDown, BiChevronLeft } from "react-icons/bi";

const AccordionItem = ({ label, content }) => {

  const [isOpen, setIsOpen] = useState(false)

  const toggle = () => setIsOpen((prev) => !prev)

  return (
    <div>
      <div
        onClick={toggle}
        className={`flex-between select-none h-12 text-sm px-4 flex-ic duration-300 min-h-20 group cursor-pointer ${isOpen ? "bg-blue-500/15 text-blue-500" : ""}`}
        tabIndex="1"
      >
        <div className="duration-300 cursor-pointer w-full">{label}</div>
        <BiChevronLeft className={`${isOpen ? "-rotate-90" : ""} duration-300 text-2xl`}/>
      </div>
      <div className={`duration-300 transition-all text-sm text-slate-500 ${isOpen ? "h-full p-5" : "h-01 opacity-0! overflow-hidden! invisible p-0! whitespace-nowrap"}`}>
        {content}
      </div>
    </div>
  );
};

export default AccordionItem;
