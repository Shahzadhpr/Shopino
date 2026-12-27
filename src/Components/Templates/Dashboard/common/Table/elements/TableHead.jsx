import clsx from "clsx";

// Table header section with the blue-tinted column row.
const TableHead = ({ children, className = "" }) => (
  <thead className={clsx("bg-sky-50 text-xs font-bold text-slate-500", className)}>{children}</thead>
);

export default TableHead;
