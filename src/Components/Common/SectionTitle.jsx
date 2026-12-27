// Section heading with the blue brand accent bar.
const SectionTitle = ({ text, description }) => (
  <div className="space-y-3">
    <div className="flex items-center gap-2">
      <span className="h-6 w-2 rounded-full bg-linear-to-b from-sky-400 to-blue-600" aria-hidden="true" />
      <h2 className="text-2xl font-extrabold text-slate-800">{text}</h2>
    </div>
    {description ? <p className="max-w-2xl text-sm leading-7 text-slate-400">{description}</p> : null}
  </div>
);

export default SectionTitle;
