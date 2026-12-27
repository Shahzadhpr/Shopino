import { Toaster } from "sonner";
import {
  TbAlertTriangleFilled,
  TbCircleCheckFilled,
  TbCircleXFilled,
  TbInfoCircleFilled,
  TbLoader2,
} from "react-icons/tb";

// Shopino-themed Sonner toasts: RTL, brand colors, custom status icons.
const ThemedToaster = () => (
  <Toaster
    position="top-right"
    dir="rtl"
    closeButton
    duration={4200}
    gap={10}
    offset={16}
    mobileOffset={{ top: 12, right: 12, left: 12 }}
    style={{ "--border-radius": "20px", "--width": "380px" }}
    icons={{
      success: <TbCircleCheckFilled aria-hidden="true" className="text-[22px] text-brand-600" />,
      error: <TbCircleXFilled aria-hidden="true" className="text-[22px] text-accent-600" />,
      warning: <TbAlertTriangleFilled aria-hidden="true" className="text-[22px] text-amber-500" />,
      info: <TbInfoCircleFilled aria-hidden="true" className="text-[22px] text-brand-500" />,
      loading: <TbLoader2 aria-hidden="true" className="animate-spin text-[22px] text-brand-600" />,
    }}
    toastOptions={{
      classNames: {
        toast: "shopino-toast",
        success: "shopino-toast-success",
        error: "shopino-toast-error",
        warning: "shopino-toast-warning",
        info: "shopino-toast-info",
        loading: "shopino-toast-loading",
        title: "shopino-toast-title",
        description: "shopino-toast-description",
        closeButton: "shopino-toast-close",
        actionButton: "shopino-toast-action",
        cancelButton: "shopino-toast-cancel",
      },
    }}
  />
);

export default ThemedToaster;
