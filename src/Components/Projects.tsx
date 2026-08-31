import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { FaGithub } from "react-icons/fa";
const projectsDetail = [
  {
    id: 1,
    name: "The Wild Oasis - Cabins Booking Application",
    description:
      "Implemented user authentication, cabin browsing, and reservation management with Supabase. Developed responsive UI and integrated CRUD operations for cabins and bookings.",
    techStack: ["Next.js", "Supabase", "Context Api", "Tailwind CSS"],
    demoLink:
      "https://the-wild-oasis-website-nextjs-mfnv1822n-paw-patrol2.vercel.app/",
    gitHub: "https://github.com/alagammaiL/the-wild-oasis-website.git",
    imageSrc: "/wild-oasis.png",
  },
  {
    id: 2,
    name: "Natours – MERN Travel Booking Application",
    description:
      "Built responsive MERN application with authentication, React Hooks, Context API, and REST APIs.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Context API"],
    demoLink: "https://natours-v65z.onrender.com/",
    gitHub: "https://github.com/alagammaiL/natours.git",
    imageSrc: "/natours.png",
  },
];
export default function Projects() {
  return (
    <div>
      <div className="flex items-center my-4 md:my-8 flex-col justify-center uppercase font-extrabold text-secondary-900">
        Featured Projects
      </div>
      <div className="grid grid-rows-1 md:grid-cols-2  gap-12">
        {projectsDetail.map((project) => {
          return (
            <div
              key={project.id}
              className="grid grid-rows-1 md:grid-cols-2 gap-6"
            >
              <div className="relative order-2 md:order-1 aspect-[4/3] overflow-hidden rounded-md">
                <img
                  src={project.imageSrc}
                  alt={project.name}
                  className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="flex order-1 md:order-2 flex-col gap-2">
                <h1 className="text-xl font-extrabold tracking-tight">
                  {project.name}
                </h1>
                <p className="text-xs text-stone-500 ">{project.description}</p>
                <ul className="flex flex-row gap-2 flex-wrap my-4">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="bg-secondary-200 rounded-xl p-1 text-sm"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-row gap-4 text-sm">
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-row gap-1 "
                  >
                    <div className="text-secondary-900 font-bold">
                      Live Demo
                    </div>
                    <div className="flex items-center justify-center">
                      <ArrowTopRightOnSquareIcon className="w-5 h-5 text-secondary-900" />
                    </div>
                  </a>
                  <a
                    href={project.gitHub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-row gap-2"
                  >
                    <div className="font-bold">Git Hub</div>
                    <div className="flex items-center justify-center">
                      <FaGithub className="w-5 h-5 " />
                    </div>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
