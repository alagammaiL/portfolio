import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { XMarkIcon } from "@heroicons/react/24/solid";
type ModalProps = {
  onClose: () => void;
  children: ReactNode;
};
export default function Modal({ onClose, children }: ModalProps) {
  const ModalRoot = document.getElementById("modal");
  useEffect(() => {
    const previousOverflowY = document.body.style.overflowY;
    document.body.style.overflowY = "hidden";
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflowY = previousOverflowY;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);
  if (!ModalRoot) return null;
  return createPortal(
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 border-0 bg-black/20 backdrop-blur-sm"
        aria-label="Close navigation menu"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="absolute inset-y-0 right-0 h-screen w-3/4 max-w-sm bg-secondary-500"
      >
        <div className="flex justify-end p-5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="text-white"
          >
            <XMarkIcon className="h-6 w-6 text-white" />
          </button>
        </div>
        <div>{children}</div>
      </aside>
    </div>,
    ModalRoot,
  );
}
