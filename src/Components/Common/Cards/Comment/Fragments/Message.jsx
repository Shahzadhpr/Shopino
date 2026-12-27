// Comment body as plain text; line breaks preserved, HTML never rendered.
const Message = ({ message = "" }) => (
  <p className="text-sm leading-7 whitespace-pre-line text-justify text-slate-600">{message}</p>
);

export default Message;
