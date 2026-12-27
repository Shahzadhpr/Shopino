import { describe, expect, it } from "vitest";
import { SAMPLE_TICKETS, createTicket, loadTickets, replyTicket, setTicketStatus } from "./ticketStore";

describe("ticket store", () => {
  it("seeds sample tickets from both buyers and sellers", () => {
    expect(SAMPLE_TICKETS.some((t) => t.fromRole === "buyer")).toBe(true);
    expect(SAMPLE_TICKETS.some((t) => t.fromRole === "seller")).toBe(true);
    expect(loadTickets().length).toBeGreaterThanOrEqual(SAMPLE_TICKETS.length);
  });

  it("creates an open ticket with the first message", () => {
    const list = createTicket({ fromRole: "buyer", fromName: "تست", subject: "موضوع تست", category: "عمومی", priority: "normal", text: "سلام" });
    expect(list[0].status).toBe("open");
    expect(list[0].messages).toHaveLength(1);
  });

  it("admin reply marks answered, user reply reopens, close works", () => {
    const id = loadTickets()[0].id;
    expect(replyTicket(id, { from: "admin", name: "پشتیبانی", text: "پاسخ" }).find((t) => t.id === id).status).toBe("answered");
    expect(replyTicket(id, { from: "user", name: "تست", text: "پیگیری" }).find((t) => t.id === id).status).toBe("open");
    expect(setTicketStatus(id, "closed").find((t) => t.id === id).status).toBe("closed");
  });
});
