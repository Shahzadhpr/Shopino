// Comment author chip: initial avatar + display name (no contact details).
const UserProfile = ({ name = "کاربر شاپینو" }) => (
  <div className="flex items-center gap-2.5">
    <span
      className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sm font-black text-blue-700"
      aria-hidden="true"
    >
      {String(name).trim().charAt(0) || "ک"}
    </span>
    <p className="text-sm font-bold text-slate-700">{name}</p>
  </div>
);

export default UserProfile;
