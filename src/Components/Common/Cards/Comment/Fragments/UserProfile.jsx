// Comment author chip: initial avatar + display name (no contact details).
const UserProfile = ({ name = "کاربر شاپینو", verified = false, isLocal = false }) => (
  <div className="flex items-center gap-2.5">
    <span
      className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-800"
      aria-hidden="true"
    >
      {String(name).trim().charAt(0) || "ک"}
    </span>
    <span>
      <span className="block text-sm font-semibold text-ink">{name}</span>
      <span className="mt-0.5 flex gap-1.5">
        {verified ? (
          <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700">خریدار</span>
        ) : null}
        {isLocal ? (
          <span className="rounded-full bg-accent-50 px-2 py-0.5 text-[10px] font-semibold text-accent-700">دیدگاه شما</span>
        ) : null}
      </span>
    </span>
  </div>
);

export default UserProfile;
