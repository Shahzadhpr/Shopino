// Seller application store: the applicant form saves its request here
// (localStorage, demo only) and the admin sellers page merges it into the
// review list, so what the applicant submits is what the admin reviews.
// Only document file names are kept — never file contents or real IDs.
const KEY = "shopino-seller-applications-v1";

const storage = () => {
  try { return globalThis.localStorage ?? null; } catch { return null; }
};

// All locally submitted seller applications, newest first.
export const loadSellerApplications = () => {
  const raw = storage()?.getItem(KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
};

// Save one application; returns the full list.
export const saveSellerApplication = (application) => {
  const list = [application, ...loadSellerApplications().filter((a) => a.id !== application.id)];
  storage()?.setItem(KEY, JSON.stringify(list));
  return list;
};

// Mask a phone for display: keep prefix and last 4 digits only.
export const maskPhone = (phone) => {
  const digits = String(phone ?? "").replace(/\D/g, "");
  return digits.length >= 7 ? `${digits.slice(0, 4)}•••${digits.slice(-4)}` : "—";
};
