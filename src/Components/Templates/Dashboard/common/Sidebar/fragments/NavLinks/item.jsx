import clsx from "clsx";
import { NavLink } from "react-router";

// Sidebar NavItem template: icon chip + label, blue active state from the router.
const NavItem = ({ label = "", href, icon, end = false, onNavigate }) => (
  <NavLink
    to={href}
    end={end}
    onClick={onNavigate}
    className={({ isActive }) =>
      clsx(
        "relative flex items-center gap-3 rounded-xl p-1.5 transition-all duration-150",
        isActive ? "bg-sky-50" : "hover:bg-sky-50/70",
      )
    }>
    {({ isActive }) => (
      <>
        {isActive && (
          <span className="absolute inset-y-2 -right-1 w-1 rounded-full bg-blue-600" aria-hidden="true" />
        )}
        <span
          className={clsx(
            "flex size-10 shrink-0 items-center justify-center rounded-lg text-xl transition-colors",
            isActive ? "bg-blue-600 text-white shadow-md shadow-blue-500/30" : "bg-sky-100 text-blue-700",
          )}>
          {icon}
        </span>
        <span className={clsx("text-sm", isActive ? "font-bold text-blue-800" : "text-slate-600")}>
          {label}
        </span>
      </>
    )}
  </NavLink>
);

export default NavItem;
