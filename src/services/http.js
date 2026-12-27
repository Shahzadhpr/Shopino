import axios from "axios";

// Single axios instance: cookie auth (HttpOnly) rides along via withCredentials.
const baseURL = import.meta.env.VITE_API_BASE_URL || "https://shopino.pachim.run";

const http = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

// Normalized API error so callers only ever handle { status, message }.
export class ApiError extends Error {
  constructor(message, status = 0, data = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

const GENERIC_MESSAGE = "خطایی رخ داد؛ لطفاً دوباره تلاش کنید";

// Convert any axios failure into an ApiError with a safe, generic message.
export const normalizeApiError = (error) => {
  if (error instanceof ApiError) return error;

  const status = error?.response?.status ?? 0;
  const data = error?.response?.data ?? null;

  if (error?.code === "ECONNABORTED") {
    return new ApiError("پاسخ سرور طول کشید؛ دوباره تلاش کنید", 0, data);
  }
  if (!error?.response) {
    return new ApiError("ارتباط با سرور برقرار نشد؛ اینترنت را بررسی کنید", 0, data);
  }
  if (status >= 500) {
    // Never surface raw server internals to the user.
    return new ApiError(GENERIC_MESSAGE, status, null);
  }
  const serverMessage =
    typeof data?.message === "string" && data.message.trim() ? data.message : null;
  return new ApiError(serverMessage || GENERIC_MESSAGE, status, data);
};

// Auth layer registers a hook here to clear session state on 401.
let unauthorizedHandler = null;
export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = typeof handler === "function" ? handler : null;
};

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError = normalizeApiError(error);
    if (apiError.status === 401 && unauthorizedHandler) {
      unauthorizedHandler(apiError);
    }
    return Promise.reject(apiError);
  },
);

export default http;
