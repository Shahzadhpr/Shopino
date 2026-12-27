import { useState } from "react";
import FullReadContainer from "./Fragments/FullReadContainer";

// Product description as plain text (API content is never rendered as HTML).
const Description = ({ description = "" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const text = description.trim();
  const isLong = text.length > 420;

  return (
    <section className="space-y-4 rounded-2xl border border-sky-100 bg-white p-5 shadow-sm shadow-sky-50">
      <h2 className="text-lg font-black text-slate-700">توضیحات محصول</h2>
      {text ? (
        <FullReadContainer isOpen={!isLong || isOpen} onToggle={() => setIsOpen((open) => !open)}>
          <p className="text-sm leading-8 whitespace-pre-line text-justify text-slate-600">{text}</p>
        </FullReadContainer>
      ) : (
        <p className="rounded-xl bg-sky-50/70 p-4 text-sm text-slate-500">
          برای این محصول توضیحی ثبت نشده است.
        </p>
      )}
    </section>
  );
};

export default Description;
