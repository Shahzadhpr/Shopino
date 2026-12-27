import clsx from "clsx";

// Toolbar strip above a table card; holds title, search, and actions.
const TableToolbar = ({ children, className = "" }) => (
  <div className={clsx("flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 px-4 py-3", className)}>
    {children}
  </div>
);

export default TableToolbar;
