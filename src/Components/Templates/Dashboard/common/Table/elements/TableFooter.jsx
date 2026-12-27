import clsx from "clsx";

// Footer strip under a table card; holds pagination.
const TableFooter = ({ children, className = "" }) => (
  <div className={clsx("border-t border-sky-100 bg-sky-50/50 px-4 py-3", className)}>{children}</div>
);

export default TableFooter;
