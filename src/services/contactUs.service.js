import http from "./http";
import { normalizeDigits } from "@/lib/digits";

// Whitelist + trim the payload: extra form fields (e.g. honeypot) never leave the client.
export const normalizeContactPayload = (form = {}) => ({
  name: String(form.name ?? "").trim(),
  phone: normalizeDigits(String(form.phone ?? "")).replace(/[\s-]/g, ""),
  subject: String(form.subject ?? "").trim(),
  content: String(form.content ?? "").trim(),
});

// Submit the contact form to POST /v1/contact-us/.
export const sendContactUsMessage = async (form) => {
  const { data } = await http.post("/v1/contact-us/", normalizeContactPayload(form));
  return data;
};
