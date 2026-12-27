import clsx from "clsx";

// One table row with a soft hover highlight.
const TableRow = ({ children, className = "" }) => (
  <tr className={clsx("transition-colors hover:bg-sky-50/60", className)}>{children}</tr>
);

export default TableRow;
