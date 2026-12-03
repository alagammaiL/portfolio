import { useEffect } from "react";
import About from "./About";
import Education from "./Education";
import Experience from "./Experience";
import Home from "./Home";
import Projects from "./Projects";
import Skills from "./Skills";
export default function Profile() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("motion-revealed");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    document
      .querySelectorAll("[data-reveal]")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col gap-10 md:gap-20">
      <Home />
      <div
        id="about"
        data-reveal
        className="scroll-mt-24 bg-white rounded-3xl  p-8"
      >
        <About />
      </div>
      <div id="skills" data-reveal className="scroll-mt-24 bg-white rounded-3xl p-8">
        <Skills />
      </div>
      <div
        id="projects"
        data-reveal
        className="scroll-mt-24  bg-white rounded-3xl p-8"
      >
        <Projects />
      </div>
      <div
        id="experience"
        data-reveal
        className="scroll-mt-24  bg-white rounded-3xl p-8"
      >
        <Experience />
      </div>
      <div
        id="education"
        data-reveal
        className="scroll-mt-24  bg-white rounded-3xl p-4 md:p-8"
      >
        <Education />
      </div>
    </div>
  );
}
