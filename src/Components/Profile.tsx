import About from "./About";
import Education from "./Education";
import Experience from "./Experience";
import Home from "./Home";
import Projects from "./Projects";
import Skills from "./Skills";
export default function Profile() {
  return (
    <div className="flex flex-col gap-10 md:gap-20">
      <Home />
      <div id="about" className="scroll-mt-24 bg-white rounded-3xl  p-8">
        <About />
      </div>
      <div id="skills" className="scroll-mt-24 bg-white rounded-3xl p-8">
        <Skills />
      </div>
      <div id="projects" className="scroll-mt-24  bg-white rounded-3xl p-8">
        <Projects />
      </div>
      <div id="experience" className="scroll-mt-24  bg-white rounded-3xl p-8">
        <Experience />
      </div>
      <div
        id="education"
        className="scroll-mt-24  bg-white rounded-3xl p-4 md:p-8"
      >
        <Education />
      </div>
    </div>
  );
}
