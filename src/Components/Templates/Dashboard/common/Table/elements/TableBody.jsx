import clsx from "clsx";

// Table body with row dividers.
const TableBody = ({ children, className = "" }) => (
  <tbody className={clsx("divide-y divide-sky-50", className)}>{children}</tbody>
);

export default TableBody;
