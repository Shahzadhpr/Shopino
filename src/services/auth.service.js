// Demo auth service: a clearly-labeled local OTP flow for the standalone
// Shopino v2 presentation. No SMS is sent and no backend is called; the
// sample code below is shown in the UI so anyone can try the flow. A real
// backend can replace these functions later without touching the UI,
// because the signatures and returned user shape stay the same.

// The one sample code accepted by the demo (displayed in the auth UI).
export const DEMO_OTP_CODE = "1111";

// localStorage key for the demo session (name + phone only, never a token).
const SESSION_KEY = "shopino-demo-user";

// Small simulated latency so loading states behave like a real request.
const delay = () =>
  new Promise((resolve) => setTimeout(resolve, import.meta.env.MODE === "test" ? 0 : 450));

// Build the whitelisted demo user; role is always forced to a normal user.
const demoUser = ({ name, phone }) => ({
  id: `demo-${phone}`,
  name: name?.trim() || "کاربر شاپینو",
  phone,
  role: "user",
  isDemo: true,
});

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
