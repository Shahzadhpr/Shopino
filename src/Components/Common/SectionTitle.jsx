import { Link } from "react-router";
import { TbChevronLeft } from "react-icons/tb";

// Section heading: bold title, hairline rule, and a pill "view all" link.
const SectionTitle = ({ text, description, href, linkText = "مشاهده همه" }) => (
  <div className="w-full">
    <div className="flex items-center gap-4">
      <h2 className="flex shrink-0 items-center gap-2.5 text-xl font-black text-ink sm:text-2xl">
        <span className="h-7 w-1.5 rounded-full bg-linear-to-b from-accent-500 to-brand-600" aria-hidden="true" />
        {text}
      </h2>
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
      {href ? (
        <Link
          to={href}
          className="flex shrink-0 items-center gap-1 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-bold text-brand-700 shadow-soft transition-colors hover:border-brand-300 hover:bg-brand-50"
        >
          {linkText}
          <TbChevronLeft aria-hidden="true" className="text-sm" />
        </Link>
      ) : null}
    </div>
    {description ? <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">{description}</p> : null}
  </div>
);

export default SectionTitle;
