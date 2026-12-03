import { ArrowUpIcon } from "@heroicons/react/24/solid";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="p-6 bg-slate-900 grid grid-rows-1 md:grid-cols-3 gap-4">
      <div className=" flex flex-row items-center justify-center md:items-start md:justify-start gap-2">
        <div className="w-10 h-10 rounded-full bg-secondary-600 text-white flex items-center justify-center">
          AL
        </div>
        <div className="flex flex-col ">
          <div className="font-medium text-md text-white">
            Alagammai Lakshmanan
          </div>
          <div className="font-medium text-md text-white">
            Fullstack Developer
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center md:items-center md:justify-center text-white text-sm">
        <p>&copy; 2026 All Rights Reserved</p>
      </div>
      <div className="flex flex-row items-center justify-center gap-5 md:items-center md:justify-center md:gap-10">
        <a
          href="https://github.com/alagammaiL"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
        >
          <div className="rounded-full w-8 h-8 bg-secondary-300 flex items-center justify-center hover:bg-white">
            <FaGithub className="w-5 h-5 " />
          </div>
        </a>
        <a
          href="https://www.linkedin.com/in/alagammai-lakshmanan100398/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
        >
          <div className="rounded-full w-8 h-8 bg-secondary-300 flex items-center justify-center hover:bg-white">
            <FaLinkedin className="w-5 h-5" />
          </div>
        </a>
        <a href="#top" aria-label="Back to top">
          <div className="rounded-full w-8 h-8 bg-secondary-300 flex items-center justify-center hover:bg-white">
            <ArrowUpIcon className="w-5 h-5" />
          </div>
        </a>
      </div>
    </div>
  );
}
