import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { Bars3Icon } from "@heroicons/react/24/solid";
import { useState } from "react";
import Modal from "./Modal";
import Navigation from "./Navigation";
export default function ResumeButton() {
  const [isModal, setOpenModal] = useState<boolean>(false);
  function handleClose() {
    setOpenModal(false);
  }
  function handleOpen() {
    setOpenModal(true);
  }
  return (
    <div className="flex flex-row items-center justify-center gap-8">
      <a
        href="/Alagammai_Lakshmanan_resume.pdf"
        download="Alagammai_Lakshmanan_Resume.pdf"
        aria-label="Download resume"
        className="flex items-center justify-center rounded-full bg-primary-900 p-2 text-white md:max-w-sm md:rounded-xl md:p-2 md:text-sm lg:text-lg"
      >
        <div className="flex flex-row gap-2">
          <ArrowDownTrayIcon className="h-5 w-5 text-white" />
          <span className="hidden md:inline">Download Resume</span>
        </div>
      </a>
      <button
        type="button"
        className="block text-primary-900 md:hidden"
        onClick={handleOpen}
        aria-label="Open navigation menu"
        aria-expanded={isModal}
        aria-controls="mobile-navigation"
      >
        <Bars3Icon className="w-8 h-8" />
      </button>
      {isModal && (
        <Modal onClose={handleClose}>
          <Navigation mobile onNavigate={handleClose} />
        </Modal>
      )}
    </div>
  );
}
