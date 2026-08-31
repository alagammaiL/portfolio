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
    document.body.style.overflowY = "hidden";
    return () => {
      document.body.style.overflowY = "";
    };
  });
  if (!ModalRoot) return null;
  return createPortal(
    <div>
      <div
        id="backdrop"
        className="backdrop-blur-sm bg-black/10"
        onClick={onClose}
      ></div>
      <div className="fixed top-0 right-0 z-50 h-screen w-3/4 bg-secondary-500 ">
        {/* Close */}
        <div className="flex justify-end p-5">
          <button onClick={onClose}>
            <XMarkIcon className="h-6 w-6 text-white" />
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>,
    ModalRoot,
  );
}
