// Local-only admin UI preview: dev server only, never in a production build.
export const isAdminPreviewEnabled = (env = import.meta.env) =>
  env?.DEV === true && env?.VITE_ADMIN_PREVIEW === "true";
