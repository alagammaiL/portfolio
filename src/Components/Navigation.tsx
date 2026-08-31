type NavigationProps = {
  mobile?: boolean;
};
export default function Navigation({ mobile = false }: NavigationProps) {
  return (
    <nav
      className={`${mobile ? "flex flex-col gap-8 items-center justify-center text-2xl" : "hidden sm:gap-2 md:flex  md:flex-row md:items-center md:justify-center md:gap-6"}`}
    >
      <a
        href="#about"
        className={`${mobile ? `text-lg` : "text-sm lg:text-lg"}`}
      >
        About
      </a>
      <a
        href="#skills"
        className={`${mobile ? `text-lg` : "text-sm lg:text-lg"}`}
      >
        Skills
      </a>
      <a
        href="#experience"
        className={`${mobile ? `text-lg` : "text-sm lg:text-lg"}`}
      >
        Experience
      </a>
      <a
        href="#projects"
        className={`${mobile ? `text-lg` : "text-sm lg:text-lg"}`}
      >
        Projects
      </a>
      <a
        href="#education"
        className={`${mobile ? `text-lg` : "text-sm lg:text-lg"}`}
      >
        Education
      </a>
      <a
        href="#contact"
        className={`${mobile ? `text-lg` : "text-sm lg:text-lg"}`}
      >
        Contact
      </a>
    </nav>
  );
}
