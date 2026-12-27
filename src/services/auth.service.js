// Demo auth service: a clearly-labeled local OTP flow for the standalone
// Shopino v2 presentation. No SMS is sent and no backend is called; the
// sample code below is shown in the UI so anyone can try the flow. A real
// backend can replace these functions later without touching the UI,
// because the signatures and returned user shape stay the same.

// The one sample code accepted by the demo (displayed in the auth UI).
export const DEMO_OTP_CODE = "1111";

// Ready-made demo accounts shown on the login page (fictional phones).
// Signing in with one lands on its panel; any other valid phone is a buyer.
export const DEMO_ACCOUNTS = [
  { role: "admin", label: "مدیر فروشگاه", name: "مدیر نمونه شاپینو", phone: "09120000001", route: "/admin" },
  { role: "seller", label: "فروشنده", name: "فروشنده نمونه شاپینو", phone: "09120000002", route: "/seller" },
  { role: "buyer", label: "خریدار", name: "خریدار نمونه شاپینو", phone: "09120000003", route: "/account" },
];

// The demo account for a phone, or null for a regular shopper.
export const demoAccountForPhone = (phone) =>
  DEMO_ACCOUNTS.find((account) => account.phone === phone) ?? null;

// localStorage key for the demo session (name + phone only, never a token).
const SESSION_KEY = "shopino-demo-user";

// Small simulated latency so loading states behave like a real request.
const delay = () =>
  new Promise((resolve) => setTimeout(resolve, import.meta.env.MODE === "test" ? 0 : 450));

// Build the whitelisted demo user; role comes only from the known demo
// phones above, never from stored/client-supplied role values.
const demoUser = ({ name, phone }) => {
  const account = demoAccountForPhone(phone);
  return {
    id: `demo-${phone}`,
    name: name?.trim() || account?.name || "کاربر شاپینو",
    phone,
    role: account?.role ?? "user",
    route: account?.route ?? "/",
    isDemo: true,
  };
};

// Read and re-validate the stored session; tampered values are dropped.
const readSession = () => {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!/^09\d{9}$/.test(parsed?.phone ?? "")) return null;
    const name = typeof parsed.name === "string" ? parsed.name.slice(0, 40) : "";
    return demoUser({ name, phone: parsed.phone });
  } catch {
    return null;
  }
};

// "Send" the demo code: validates the phone shape, sends nothing anywhere.
export const sendOtp = async (phone) => {
  await delay();
  if (!/^09\d{9}$/.test(phone ?? "")) {
    throw new Error("شماره موبایل معتبر نمی‌باشد");
  }
  return { demo: true, code: DEMO_OTP_CODE };
};

// Verify the sample code and persist the demo session locally.
export const verifyOtp = async (phone, otp, { name = "" } = {}) => {
  await delay();
  if (!/^09\d{9}$/.test(phone ?? "")) {
    throw new Error("شماره موبایل معتبر نمی‌باشد");
  }
  if (otp !== DEMO_OTP_CODE) {
    throw new Error("کد تایید نادرست است؛ کد نمونه‌ی نمایشی را وارد کنید");
  }
  const user = demoUser({ name, phone });
  try {
    window.localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ name: user.name, phone: user.phone }),
    );
  } catch {
    // Storage may be unavailable (private mode); the in-memory user still works.
  }
  return user;
};

// Unwrap an API-style envelope ({ data: { user } }) down to the user object.
export const extractUser = (data) => data?.data?.user ?? data?.user ?? data?.data ?? data ?? null;

// Current demo user from local storage, or null when logged out.
export const getMe = async () => readSession();

// End the demo session by clearing the stored user.
export const logout = async () => {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Nothing to clear when storage is unavailable.
  }
  return { demo: true };
};
