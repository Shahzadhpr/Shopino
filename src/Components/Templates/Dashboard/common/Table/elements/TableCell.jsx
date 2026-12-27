import clsx from "clsx";

// Table cell; pass head for a semantic header cell.
const TableCell = ({ children, className = "", head = false, ...props }) => {
  const Tag = head ? "th" : "td";
  return (
    <Tag
      scope={head ? "col" : undefined}
      className={clsx("px-4 py-3 text-start align-middle", head ? "whitespace-nowrap" : "text-sm text-slate-700", className)}
      {...props}>
      {children}
    </Tag>
  );
};

export default TableCell;
