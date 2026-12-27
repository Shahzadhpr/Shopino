// Read a normalized role from whatever shape the /v1/auth/me payload uses.
// The spec never documents the role field, so accept role/type/roles/isAdmin.
export const getUserRole = (user) => {
  if (!user || typeof user !== "object") return null;
  if (user.isAdmin === true) return "admin";
  const raw = user.role ?? user.type;
  if (typeof raw === "string" && raw.trim()) return raw.trim().toLowerCase();
  if (Array.isArray(user.roles)) {
    const roles = user.roles.map((role) => String(role).trim().toLowerCase());
    if (roles.includes("admin")) return "admin";
    if (roles.length) return roles[0];
  }
  return "user";
};

// True only for an explicit admin role; never guess from other fields.
export const isAdminUser = (user) => getUserRole(user) === "admin";
