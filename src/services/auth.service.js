import http from "./http";

// Request an OTP code for the given phone number.
export const sendOtp = async (phone) => {
  const { data } = await http.post("/v1/auth/send", { phone });
  return data;
};

// Verify the OTP; the session token arrives as an HttpOnly cookie, never in JS.
export const verifyOtp = async (phone, otp, isSeller = false) => {
  const { data } = await http.post("/v1/auth/verify", { phone, otp, isSeller });
  return data;
};

// Unwrap the API envelope ({ data: { user } }) down to the user object.
export const extractUser = (data) => data?.data?.user ?? data?.user ?? data?.data ?? data ?? null;

// Fetch the current user from the session cookie (401 when logged out).
export const getMe = async () => {
  const { data } = await http.get("/v1/auth/me");
  return extractUser(data);
};

// End the session server-side so the cookie is cleared.
export const logout = async () => {
  const { data } = await http.post("/v1/auth/logout");
  return data;
};
