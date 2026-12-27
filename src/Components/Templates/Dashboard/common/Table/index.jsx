import clsx from "clsx";

// Semantic table with horizontal scroll on small screens.
const Table = ({ children, className = "", label }) => (
  <div className="overflow-x-auto">
    <table aria-label={label} className={clsx("w-full min-w-[640px] border-collapse text-start", className)}>
      {children}
    </table>
  </div>
);

export default Table;
