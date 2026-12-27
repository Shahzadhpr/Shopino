// Support ticket store: buyer/seller tickets and the admin replies live
// in one localStorage-backed list, so a ticket submitted in the buyer or
// seller panel appears in the admin panel and the admin answer shows back
// in the same chat thread. Seeded with fictional sample conversations; a
// real backend would replace this module with API calls of the same shape.
const KEY = "shopino-tickets-v1";

const msg = (id, from, name, text, at) => ({ id, from, name, text, at });

// Fictional sample tickets from buyers and sellers, with admin replies.
export const SAMPLE_TICKETS = [
  {
    id: "ticket-1", code: "TKT-1042", fromRole: "buyer", fromName: "سارا محمدی",
    subject: "سفارشم هنوز نرسیده", category: "پیگیری سفارش", priority: "high",
    status: "answered", createdAt: "2026-12-26T09:10:00.000Z",
    messages: [
      msg("m1", "user", "سارا محمدی", "سلام، سفارش SH-10521 رو دو روزه ثبت کردم ولی هنوز به دستم نرسیده. کی می‌رسه؟", "2026-12-26T09:10:00.000Z"),
      msg("m2", "admin", "پشتیبانی شاپینو", "سلام سارا جان، سفارشت از فروشگاه تک‌لند ارسال شده و الان دست پیک هست؛ امروز تا ساعت ۱۸ تحویل داده می‌شه. کد رهگیری رو هم پیامک کردیم.", "2026-12-26T10:02:00.000Z"),
      msg("m3", "user", "سارا محمدی", "ممنون، منتظرم. اگه امروز نرسید دوباره پیام می‌دم.", "2026-12-26T10:15:00.000Z"),
    ],
  },
  {
    id: "ticket-2", code: "TKT-1041", fromRole: "buyer", fromName: "امیر رضایی",
    subject: "درخواست بازگشت وجه کنسول", category: "بازگشت کالا", priority: "normal",
    status: "open", createdAt: "2026-12-27T07:40:00.000Z",
    messages: [
      msg("m1", "user", "امیر رضایی", "سلام، کنسولی که خریدم دسته‌اش مشکل داره و می‌خوام برگردونم. مراحل بازگشت چیه؟", "2026-12-27T07:40:00.000Z"),
    ],
  },
  {
    id: "ticket-3", code: "TKT-1038", fromRole: "seller", fromName: "تک‌لند",
    subject: "تسویه‌ی آذر کی واریز می‌شه؟", category: "تسویه و کیف پول", priority: "normal",
    status: "answered", createdAt: "2026-12-24T12:00:00.000Z",
    messages: [
      msg("m1", "user", "تک‌لند", "سلام، تسویه‌ی فروش آذر هنوز به حساب نیومده. زمان‌بندی تسویه چطوره؟", "2026-12-24T12:00:00.000Z"),
      msg("m2", "admin", "پشتیبانی شاپینو", "سلام، تسویه‌ها هر دوشنبه انجام می‌شه؛ مبلغ آذر شما دوشنبه‌ی آینده به شبای ثبت‌شده واریز می‌شه و رسیدش در کیف پول پنل فروشنده قابل مشاهده‌ست.", "2026-12-24T13:20:00.000Z"),
    ],
  },
  {
    id: "ticket-4", code: "TKT-1035", fromRole: "seller", fromName: "خانه‌ی مدرن",
    subject: "کالام چرا تایید نشد؟", category: "تایید کالا", priority: "low",
    status: "closed", createdAt: "2026-12-20T08:30:00.000Z",
    messages: [
      msg("m1", "user", "خانه‌ی مدرن", "سرخ‌کن جدید رو ثبت کردم ولی تایید نشد؛ دلیلش چیه؟", "2026-12-20T08:30:00.000Z"),
      msg("m2", "admin", "پشتیبانی شاپینو", "عکس اصلی کالا تار بود؛ عکس واضح‌تر بذارید تا سریع تایید بشه.", "2026-12-20T09:05:00.000Z"),
      msg("m3", "user", "خانه‌ی مدرن", "عکس رو عوض کردم و تایید شد، ممنون.", "2026-12-21T11:00:00.000Z"),
    ],
  },
];

const storage = () => {
  try { return globalThis.localStorage ?? null; } catch { return null; }
};

// All tickets: locally saved list when present, otherwise the seed.
export const loadTickets = () => {
  const raw = storage()?.getItem(KEY);
  if (!raw) return SAMPLE_TICKETS;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : SAMPLE_TICKETS;
  } catch { return SAMPLE_TICKETS; }
};

const save = (tickets) => { storage()?.setItem(KEY, JSON.stringify(tickets)); return tickets; };

// Create a ticket from the buyer/seller panel; returns the full list.
export const createTicket = ({ fromRole, fromName, subject, category, priority, text }) => {
  const now = new Date().toISOString();
  const ticket = {
    id: `ticket-${Date.now()}`,
    code: `TKT-${1043 + loadTickets().length}`,
    fromRole, fromName, subject, category, priority,
    status: "open", createdAt: now,
    messages: [msg(`m-${Date.now()}`, "user", fromName, text, now)],
  };
  return save([ticket, ...loadTickets()]);
};

// Append a chat message; admin reply marks answered, user reply reopens.
export const replyTicket = (ticketId, { from, name, text }) =>
  save(loadTickets().map((ticket) =>
    ticket.id !== ticketId
      ? ticket
      : {
          ...ticket,
          status: from === "admin" ? "answered" : "open",
          messages: [...ticket.messages, msg(`m-${Date.now()}`, from, name, text, new Date().toISOString())],
        },
  ));

// Close or reopen a ticket from the admin side.
export const setTicketStatus = (ticketId, status) =>
  save(loadTickets().map((ticket) => (ticket.id === ticketId ? { ...ticket, status } : ticket)));
