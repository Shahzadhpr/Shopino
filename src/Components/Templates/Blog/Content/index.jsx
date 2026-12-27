// Article body: plain-text paragraphs only, never injected HTML.
const Content = ({ paragraphs = [] }) => (
  <div className="space-y-5 text-justify text-[15px] leading-8 text-slate-700">
    {paragraphs.map((paragraph, index) => (
      <p key={index}>{paragraph}</p>
    ))}
  </div>
);

export default Content;
