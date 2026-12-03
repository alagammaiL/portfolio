type NavigationProps = {
  mobile?: boolean;
  onNavigate?: () => void;
};
export default function Navigation({
  mobile = false,
  onNavigate,
}: NavigationProps) {
  return (
    <nav
      aria-label={mobile ? "Mobile" : "Primary"}
      id={mobile ? "mobile-navigation" : undefined}
      className={`${mobile ? "flex flex-col gap-8 items-center justify-center text-2xl" : "hidden sm:gap-2 md:flex  md:flex-row md:items-center md:justify-center md:gap-6"}`}
    >
      <a
        href="#about"
        onClick={mobile ? onNavigate : undefined}
        className={`${mobile ? `text-lg` : "text-sm lg:text-lg"}`}
      >
        About
      </a>
      <a
        href="#skills"
        onClick={mobile ? onNavigate : undefined}
        className={`${mobile ? `text-lg` : "text-sm lg:text-lg"}`}
      >
        Skills
      </a>
      <a
        href="#experience"
        onClick={mobile ? onNavigate : undefined}
        className={`${mobile ? `text-lg` : "text-sm lg:text-lg"}`}
      >
        Experience
      </a>
      <a
        href="#projects"
        onClick={mobile ? onNavigate : undefined}
        className={`${mobile ? `text-lg` : "text-sm lg:text-lg"}`}
      >
        Projects
      </a>
      <a
        href="#education"
        onClick={mobile ? onNavigate : undefined}
        className={`${mobile ? `text-lg` : "text-sm lg:text-lg"}`}
      >
        Education
      </a>
      <a
        href="#contact"
        onClick={mobile ? onNavigate : undefined}
        className={`${mobile ? `text-lg` : "text-sm lg:text-lg"}`}
      >
        Contact
      </a>
    </nav>
  );
}
