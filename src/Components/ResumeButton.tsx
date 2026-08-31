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
        className=" bg-primary-900 rounded-full md:rounded-xl p-2  text-white flex items-center justify-center  md:max-w-sm md:text-sm md:p-2 lg:text-lg"
      >
        <div className="flex flex-row gap-2">
          <ArrowDownTrayIcon className="h-5 w-5 text-white" />
          <span className="hidden md:inline">Download Resume</span>
        </div>
      </a>
      <button className="block md:hidden text-primary-900" onClick={handleOpen}>
        <Bars3Icon className="w-8 h-8" />
      </button>
      {isModal && (
        <Modal onClose={handleClose}>
          <Navigation mobile={true} />
        </Modal>
      )}
    </div>
  );
}
