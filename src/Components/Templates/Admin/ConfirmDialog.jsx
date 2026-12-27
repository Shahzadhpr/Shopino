import { TbAlertTriangle, TbLoader2 } from "react-icons/tb";
import Modal, { ModalContent } from "@/Components/Templates/Dashboard/common/Modal";
import { ModalFooter } from "@/Components/Templates/Dashboard/common/Modal/ModalFooter";

// Confirmation dialog for destructive admin actions (delete, ban).
const ConfirmDialog = ({
  isOpen,
  title,
  description,
  confirmLabel = "تأیید",
  isLoading = false,
  onConfirm,
  onClose,
}) => (
  <Modal isOpen={isOpen} onClose={isLoading ? undefined : onClose} title={title}>
    <ModalContent>
      <div className="flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-2xl text-red-500">
          <TbAlertTriangle />
        </span>
        <p className="text-sm leading-7 text-slate-600">{description}</p>
      </div>
    </ModalContent>
    <ModalFooter>
      <button
        type="button"
        onClick={onClose}
        disabled={isLoading}
        className="rounded-xl border border-sky-200 px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-sky-50">
        انصراف
      </button>
      <button
        type="button"
        onClick={onConfirm}
        disabled={isLoading}
        className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-red-500/30 hover:bg-red-700">
        {isLoading && <TbLoader2 className="size-4 animate-spin" />}
        {confirmLabel}
      </button>
    </ModalFooter>
  </Modal>
);

export default ConfirmDialog;
