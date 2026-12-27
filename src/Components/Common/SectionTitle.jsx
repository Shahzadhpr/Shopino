import { Link } from "react-router";
import { TbChevronLeft } from "react-icons/tb";

// Section heading: bold title, hairline rule, and a pill "view all" link.
const SectionTitle = ({ text, description, href, linkText = "مشاهده همه" }) => (
  <div className="w-full">
    <div className="flex items-center gap-4">
      <h2 className="flex shrink-0 items-center gap-2.5 text-xl font-bold text-ink sm:text-2xl">
        <span className="h-7 w-1.5 rounded-full bg-linear-to-b from-accent-500 to-brand-600" aria-hidden="true" />
        {text}
      </h2>
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
      {href ? (
        <Link
          to={href}
          className="group flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-brand-200 bg-brand-50 py-1.5 pr-4 pl-1.5 text-[13px] font-bold text-brand-700 shadow-soft transition-all duration-300 hover:border-brand-600 hover:bg-brand-600 hover:text-white active:scale-[0.98]"
        >
          {linkText}
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-full bg-white text-brand-700 shadow-soft transition-all duration-300 group-hover:-translate-x-0.5 group-hover:bg-accent-500 group-hover:text-white"
          >
            <TbChevronLeft className="text-base" />
          </span>
        </Link>
      ) : null}
    </div>
    {description ? <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">{description}</p> : null}
  </div>
);

export default SectionTitle;
