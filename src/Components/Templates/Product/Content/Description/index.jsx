import { useState } from "react";
import SectionTitle from "@/Components/Common/SectionTitle";
import FullReadContainer from "./Fragments/FullReadContainer";

// Product description + full spec table, plain text only (never HTML).
const Description = ({ product }) => {
  const [isOpen, setIsOpen] = useState(false);
  const text = (product?.description ?? "").trim();
  const specs = Object.entries({ ...product?.filterValues, ...product?.customFields }).filter(
    ([, value]) => value !== "" && value !== null && value !== undefined,
  );
  const isLong = text.length > 420;

  return (
    <section className="space-y-5 rounded-3xl border border-line bg-surface p-5 shadow-soft sm:p-6">
      <SectionTitle text="توضیحات و مشخصات" />
      {text ? (
        <FullReadContainer
          isOpen={!isLong || isOpen}
          showToggle={isLong}
          onToggle={() => setIsOpen((open) => !open)}
        >
          <p className="text-sm leading-8 whitespace-pre-line text-justify text-ink-soft">{text}</p>
        </FullReadContainer>
      ) : (
        <p className="rounded-2xl bg-canvas p-4 text-sm text-muted">
          برای این محصول توضیحی ثبت نشده است.
        </p>
      )}
      {specs.length ? (
        <dl className="overflow-hidden rounded-2xl border border-line">
          {specs.map(([key, value], index) => (
            <div
              key={key}
              className={`grid grid-cols-3 gap-3 px-4 py-3 text-sm ${index % 2 ? "bg-surface" : "bg-canvas"}`}
            >
              <dt className="font-medium text-muted">{key}</dt>
              <dd className="col-span-2 font-semibold text-ink-soft">
                {typeof value === "object" ? JSON.stringify(value).slice(0, 120) : String(value)}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  );
};

export default Description;
