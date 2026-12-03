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
    imageWidth: 1897,
    imageHeight: 798,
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
    imageWidth: 1852,
    imageHeight: 814,
  },
];
export default function Projects() {
  return (
    <div>
      <h2 className="my-4 flex flex-col items-center justify-center text-center font-extrabold uppercase text-secondary-900 md:my-8">
        Featured Projects
      </h2>
      <div className="grid grid-cols-1 gap-12 xl:grid-cols-2">
        {projectsDetail.map((project) => {
          return (
            <article
              key={project.id}
              className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                <img
                  src={project.imageSrc}
                  alt={project.name}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="flex min-w-0 flex-col gap-2">
                <h3 className="text-xl font-extrabold tracking-tight">
                  {project.name}
                </h3>
                <p className="text-xs text-stone-600">{project.description}</p>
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
                    <div className="font-bold">GitHub</div>
                    <div className="flex items-center justify-center">
                      <FaGithub className="w-5 h-5 " />
                    </div>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
