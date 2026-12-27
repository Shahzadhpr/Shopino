// Support tickets for all three panels: buyers and sellers submit tickets
// to the admin and chat in the thread; the admin sees every ticket and
// replies in the same conversation. One shared local store, sample data.
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { TbArrowRight, TbHeadset, TbPlus, TbSend } from "react-icons/tb";
import { toFa } from "@/lib/format";
import { sanitizePlainText } from "@/lib/panelData";
import { createTicket, loadTickets, replyTicket, setTicketStatus } from "@/services/ticketStore";
import { Avatar, Badge, EmptyState, Field, FilterPills, PageHead, PanelCard, btnCoral, btnPrimary, btnSoft, inputCls } from "@/Components/Templates/Panels/ui";
import { faDate } from "@/Components/Templates/Panels/OrderBits";

const STATUS = {
  open: { label: "در انتظار پاسخ", tone: "amber" },
  answered: { label: "پاسخ داده شد", tone: "teal" },
  closed: { label: "بسته شده", tone: "slate" },
};
const PRIORITY = { high: "فوری", normal: "عادی", low: "کم‌اهمیت" };
const CATEGORIES = {
  buyer: ["پیگیری سفارش", "بازگشت کالا", "پرداخت و کیف پول", "حساب کاربری", "سایر"],
  seller: ["تسویه و کیف پول", "تایید کالا", "سفارش و ارسال", "کمیسیون", "سایر"],
};
const IDENTITIES = {
  admin: { name: "پشتیبانی شاپینو" },
  buyer: { name: "سارا محمدی" },
  seller: { name: "تک‌لند" },
};

// Chat thread: bubbles aligned by sender, reply box pinned at the bottom.
const TicketChat = ({ ticket, role, onBack, onReply, onToggleClose }) => {
  const [text, setText] = useState("");
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [ticket?.messages.length]);
  if (!ticket) {
    return (
      <PanelCard className="flex min-h-72 items-center justify-center p-6">
        <EmptyState title="یک تیکت را انتخاب کنید" description="گفت‌وگو با پشتیبانی اینجا نمایش داده می‌شود." />
      </PanelCard>
    );
  }
  const mine = (message) => (role === "admin" ? message.from === "admin" : message.from === "user");
  const send = (event) => {
    event.preventDefault();
    const clean = sanitizePlainText(text, 1000);
    if (clean.length < 2) return;
    onReply(ticket, clean);
    setText("");
  };
  return (
    <PanelCard className="flex min-h-[32rem] flex-col overflow-hidden">
      <header className="flex flex-wrap items-center gap-3 border-b border-line p-4 sm:p-5">
        <button type="button" onClick={onBack} aria-label="بازگشت به فهرست تیکت‌ها" className="flex size-10 items-center justify-center rounded-full bg-canvas text-lg text-ink-soft lg:hidden">
          <TbArrowRight aria-hidden="true" />
        </button>
        <Avatar name={ticket.fromName} coral={ticket.fromRole === "seller"} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-extrabold text-ink">{ticket.subject}</h2>
          <p className="mt-0.5 flex flex-wrap gap-x-2 text-xs text-muted">
            <span dir="ltr">{ticket.code}</span>
            <span>{ticket.fromName} ({ticket.fromRole === "buyer" ? "خریدار" : "فروشنده"})</span>
            <span>{ticket.category}</span>
            <span>اولویت {PRIORITY[ticket.priority]}</span>
          </p>
        </div>
        <Badge tone={STATUS[ticket.status].tone}>{STATUS[ticket.status].label}</Badge>
        {role === "admin" ? (
          <button type="button" onClick={() => onToggleClose(ticket)} className={btnSoft}>
            {ticket.status === "closed" ? "باز کردن دوباره" : "بستن تیکت"}
          </button>
        ) : null}
      </header>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-canvas/60 p-4 sm:p-5" aria-live="polite">
        {ticket.messages.map((message) => (
          <div key={message.id} className={`flex ${mine(message) ? "justify-start" : "justify-end"}`}>
            <div className={`max-w-[85%] rounded-3xl px-4 py-3 shadow-soft sm:max-w-[70%] ${mine(message) ? "rounded-br-md bg-brand-600 text-white" : "rounded-bl-md border border-line bg-surface text-ink"}`}>
              <p className={`mb-1 text-[11px] font-bold ${mine(message) ? "text-white/75" : "text-muted"}`}>
                {message.name} — {faDate(message.at)}
              </p>
              <p className="text-sm leading-7 break-words whitespace-pre-line">{message.text}</p>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {ticket.status === "closed" ? (
        <p className="border-t border-line p-4 text-center text-sm text-muted">این تیکت بسته شده است؛ برای موضوع جدید تیکت تازه ثبت کنید.</p>
      ) : (
        <form onSubmit={send} className="flex items-end gap-2 border-t border-line p-3 sm:p-4">
          <label className="min-w-0 flex-1">
            <span className="sr-only">متن پیام</span>
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={2}
              placeholder={role === "admin" ? "پاسخ پشتیبانی را بنویسید…" : "پیام‌تان را بنویسید…"}
              className={`${inputCls} resize-none`}
              onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); send(event); } }}
            />
          </label>
          <button type="submit" className={`${btnCoral} shrink-0`} aria-label="ارسال پیام">
            <TbSend aria-hidden="true" className="-scale-x-100 text-lg" />
            <span className="hidden sm:inline">ارسال</span>
          </button>
        </form>
      )}
    </PanelCard>
  );
};

// New ticket form for buyer/seller panels.
const NewTicketForm = ({ role, onCreate, onCancel }) => {
  const [values, setValues] = useState({ subject: "", category: CATEGORIES[role][0], priority: "normal", text: "" });
  const [error, setError] = useState("");
  const set = (key) => (event) => setValues((prev) => ({ ...prev, [key]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    if (sanitizePlainText(values.subject).length < 4 || sanitizePlainText(values.text, 1000).length < 10) {
      setError("موضوع و شرح کامل مشکل را بنویسید تا پشتیبانی سریع‌تر جواب بدهد.");
      return;
    }
    onCreate({
      subject: sanitizePlainText(values.subject),
      category: values.category,
      priority: values.priority,
      text: sanitizePlainText(values.text, 1000),
    });
  };
  return (
    <PanelCard className="mb-4 p-5 sm:p-6">
      <h2 className="mb-4 flex items-center gap-2 font-extrabold text-ink">
        <TbHeadset aria-hidden="true" className="text-xl text-brand-700" /> تیکت جدید به پشتیبانی شاپینو
      </h2>
      <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        <Field label="موضوع تیکت" className="sm:col-span-2">
          <input className={inputCls} value={values.subject} onChange={set("subject")} placeholder="مثلاً سفارشم هنوز نرسیده" autoComplete="off" />
        </Field>
        <Field label="دسته‌بندی">
          <select className={inputCls} value={values.category} onChange={set("category")}>
            {CATEGORIES[role].map((category) => <option key={category}>{category}</option>)}
          </select>
        </Field>
        <Field label="اولویت">
          <select className={inputCls} value={values.priority} onChange={set("priority")}>
            <option value="low">کم‌اهمیت</option>
            <option value="normal">عادی</option>
            <option value="high">فوری</option>
          </select>
        </Field>
        <Field label="شرح مشکل" className="sm:col-span-2">
          <textarea className={`${inputCls} resize-none`} rows={4} value={values.text} onChange={set("text")} placeholder="مشکل را کامل توضیح دهید؛ کد سفارش یا نام کالا را هم بنویسید." />
        </Field>
        {error ? <p role="alert" className="text-xs font-semibold text-accent-700 sm:col-span-2">{error}</p> : null}
        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <button type="submit" className={btnPrimary}>ثبت تیکت</button>
          <button type="button" onClick={onCancel} className={btnSoft}>انصراف</button>
        </div>
      </form>
    </PanelCard>
  );
};

// Shared tickets screen; admin sees all, buyer/seller only their own role.
const TicketsScreen = ({ role }) => {
  const [tickets, setTickets] = useState(() => loadTickets());
  const [filter, setFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const [creating, setCreating] = useState(false);
  const visible = tickets.filter((ticket) => {
    if (role !== "admin" && ticket.fromRole !== role) return false;
    if (filter === "all") return true;
    if (filter === "buyer" || filter === "seller") return ticket.fromRole === filter;
    return ticket.status === filter;
  });
  const selected = visible.find((ticket) => ticket.id === selectedId) ?? null;
  const openCount = tickets.filter((t) => t.status === "open" && (role === "admin" || t.fromRole === role)).length;

  const handleCreate = (values) => {
    const list = createTicket({ fromRole: role, fromName: IDENTITIES[role].name, ...values });
    setTickets(list);
    setSelectedId(list[0].id);
    setCreating(false);
    toast.success("تیکت ثبت شد؛ پشتیبانی در همین گفت‌وگو پاسخ می‌دهد");
  };
  const handleReply = (ticket, text) => {
    setTickets(replyTicket(ticket.id, { from: role === "admin" ? "admin" : "user", name: IDENTITIES[role].name, text }));
  };
  const handleToggleClose = (ticket) => {
    setTickets(setTicketStatus(ticket.id, ticket.status === "closed" ? "open" : "closed"));
    toast.success(ticket.status === "closed" ? "تیکت دوباره باز شد" : "تیکت بسته شد");
  };

  return (
    <>
      <PageHead
        title={role === "admin" ? "تیکت‌های پشتیبانی" : "پشتیبانی و تیکت‌ها"}
        subtitle={role === "admin" ? `${toFa(openCount)} تیکت در انتظار پاسخ از خریداران و فروشندگان` : "با پشتیبانی شاپینو در همین‌جا گفت‌وگو کنید"}
        action={role !== "admin" ? (
          <button type="button" onClick={() => setCreating((v) => !v)} className={btnCoral}>
            <TbPlus aria-hidden="true" className="text-lg" /> تیکت جدید
          </button>
        ) : null}
      />
      {creating ? <NewTicketForm role={role} onCreate={handleCreate} onCancel={() => setCreating(false)} /> : null}
      <div className="mb-4">
        <FilterPills
          label="فیلتر تیکت‌ها"
          value={filter}
          onChange={setFilter}
          options={[
            { id: "all", label: "همه", count: visible.length },
            ...(role === "admin" ? [{ id: "buyer", label: "خریداران" }, { id: "seller", label: "فروشندگان" }] : []),
            { id: "open", label: "در انتظار پاسخ" },
            { id: "answered", label: "پاسخ داده شده" },
            { id: "closed", label: "بسته شده" },
          ]}
        />
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <PanelCard className={`overflow-hidden ${selected ? "hidden lg:block" : ""}`}>
          {visible.length === 0 ? (
            <div className="p-6"><EmptyState title="تیکتی نیست" description="در این فیلتر تیکتی پیدا نشد." /></div>
          ) : (
            <ul className="divide-y divide-line">
              {visible.map((ticket) => {
                const last = ticket.messages[ticket.messages.length - 1];
                return (
                  <li key={ticket.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(ticket.id)}
                      aria-current={selectedId === ticket.id}
                      className={`flex w-full items-start gap-3 p-4 text-right transition-colors hover:bg-brand-50/60 ${selectedId === ticket.id ? "bg-brand-50" : ""}`}
                    >
                      <Avatar name={ticket.fromName} coral={ticket.fromRole === "seller"} />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="min-w-0 flex-1 truncate text-sm font-bold text-ink">{ticket.subject}</span>
                          <Badge tone={STATUS[ticket.status].tone}>{STATUS[ticket.status].label}</Badge>
                        </span>
                        <span className="mt-1 block truncate text-xs text-muted">{last?.name}: {last?.text}</span>
                        <span className="mt-1 block text-[11px] text-muted">
                          {ticket.fromName} ({ticket.fromRole === "buyer" ? "خریدار" : "فروشنده"}) — {ticket.category} — {faDate(ticket.createdAt)}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </PanelCard>
        <div className={selected ? "" : "hidden lg:block"}>
          <TicketChat ticket={selected} role={role} onBack={() => setSelectedId(null)} onReply={handleReply} onToggleClose={handleToggleClose} />
        </div>
      </div>
    </>
  );
};

export const AdminTickets = () => <TicketsScreen role="admin" />;
export const SellerTickets = () => <TicketsScreen role="seller" />;
export const AccountTickets = () => <TicketsScreen role="buyer" />;
