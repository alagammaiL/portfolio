import { ArrowRightIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Home() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 justify-center items-center p-5 gap-4 md:p-10  md:gap-10">
      <div className="mx-auto ">
        <div>
          <p className="text-sm text-secondary-900 font-bold bg-secondary-200 p-1 rounded-2xl inline">
            &lt;/&gt; Fullstack Developer
          </p>
        </div>
        <h1 className="mt-4 text-4xl font-extrabold">
          <span className="block text-2xl font-bold">Hi, I'm</span>
          <span className="block text-secondary-700">Alagammai</span>
          <span className="block">Lakshmanan</span>
        </h1>
        <div className="mt-3">
          <p className="text-sm text-stone-600 max-w-sm">
            Fullstack Developer with 3+ years of experience building scalable
            and responsible web applications using modern technologies.
          </p>
        </div>
        <div className="mt-4">
          <div className="flex flex-col md:flex-row gap-4">
            <a
              href="#projects"
              className="px-2 md:px-5 py-2 bg-primary-900 rounded-2xl text-white text-xs md:text-sm hover:bg-secondary-900 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              <div className="flex flex-row items-center justify-center gap-2">
                <div>View My Work</div> <ArrowRightIcon className="w-5 h-5" />
              </div>
            </a>
            <a
              href="#contact"
              className="px-2 md:px-5 py-2 border-2 border-transparent bg-white rounded-2xl text-black text-xs md:text-sm hover:border-primary-900 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              <div className="flex flex-row items-center justify-center gap-2">
                <EnvelopeIcon className="w-5 h-5" />
                <div> Contact Me</div>
              </div>
            </a>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex flex-col md:flex-row gap-4 ">
            <p className="flex items-start justify-start md:items-center md:justify-center text-md">
              Connect with me
            </p>
            <div className="flex flex-row gap-4 items-center justify-center">
              <a
                href="https://github.com/alagammaiL"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="w-8 h-8 bg-transparent rounded-full hover:bg-secondary-300 flex items-center justify-center hover:-translate-y-0.5 transition-all duration-200"
              >
                <FaGithub className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/alagammai-lakshmanan100398/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="w-8 h-8 bg-transparent rounded-full hover:bg-secondary-300 flex items-center justify-center hover:-translate-y-0.5 transition-all duration-200"
              >
                <FaLinkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:alagulakshmanan10398@gmail.com"
                aria-label="Email Alagammai Lakshmanan"
                className="w-8 h-8 bg-transparent rounded-full hover:bg-secondary-300 flex items-center justify-center hover:-translate-y-0.5 transition-all duration-200"
              >
                <FaEnvelope className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden sm:flex sm:items-center sm:justify-center">
        <div className="relative w-56 h-56 ">
          <img
            src="/Profile-pic.png"
            alt="Portrait of Alagammai Lakshmanan"
            width={360}
            height={360}
            className="z-30 object-cover w-full h-full "
          />

          <div className="  -right-4 -bottom-4 z-40 w-26 h-26 absolute rounded-full  bg-secondary-700 text-white flex flex-col items-center justify-center tracking-tight">
            <p>3+</p>
            <p>years</p>
            <p>experience</p>
          </div>

          <div className="bg-secondary-200 absolute -z-20 inset-0 rounded-full"></div>

          <div className="border-2  -inset-3 border-secondary-300 absolute z-30  rounded-full"></div>
          <div className="border-2  -inset-8 border-secondary-300 absolute z-30  rounded-full border-dotted"></div>
        </div>
      </div>
    </div>
  );
}
