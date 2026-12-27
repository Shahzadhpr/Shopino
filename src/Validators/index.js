import { toast } from "sonner";

// Validate and return parsed data plus a { field: message } error map.
export const validateFields = (schema, values) => {
  const result = schema.safeParse(values);
  if (result.success) return { success: true, data: result.data, errors: {} };
  const errors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { success: false, data: null, errors, firstMessage: result.error.issues[0]?.message };
};

// Legacy boolean validator: toast the first issue, as before.
export const validate = (schema, values) => {
  const result = validateFields(schema, values);
  if (!result.success) {
    toast.error(result.firstMessage || "اطلاعات واردشده معتبر نیست");
    return false;
  }
  return true;
};
