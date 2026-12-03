import {
  ComputerDesktopIcon,
  ServerIcon,
  CircleStackIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/solid";
const frontend = [
  "Next.js",
  "React.js",
  "JavaScript (ES6+)",
  "TypeScript",
  "Redux Toolkit",
  "Tailwind CSS",
  "React Hooks",
  "HTML5",
  "CSS3",
  "Material UI",
];
const backend = ["Node.js", "Express.js", "REST APIs", "JWT Authentication"];
const database = ["MongoDB", "Mongoose", "Supabase"];
const tools = [
  "Git",
  "GitHub",
  "Postman",
  "VS Code",
  "Netlify",
  "Render",
  "Vercel",
];
const skillCategory = [
  {
    name: "Frontend",
    skills: frontend,
    icon: ComputerDesktopIcon,
  },
  {
    name: "Backend",
    skills: backend,
    icon: ServerIcon,
  },
  {
    name: "Database",
    skills: database,
    icon: CircleStackIcon,
  },
  {
    name: "Tools",
    skills: tools,
    icon: WrenchScrewdriverIcon,
  },
];
export default function Skills() {
  return (
    <div>
      <h2 className="flex flex-col items-center justify-center uppercase font-extrabold text-secondary-900">
        My Skills
        <span aria-hidden="true" className="w-16 border-2 border-secondary-600" />
      </h2>
      <p className="mx-auto mt-8 max-w-2xl text-gray-500 mb-10">
        Technologies and tools I use to build modern, responsive, and scalable
        web applications.
      </p>
      <div className="grid grid-rows-1 md:grid-cols-4 gap-6">
        {skillCategory.map((category) => {
          return (
            <div
              className="flex flex-col gap-4 group bg-secondary-100 rounded-xl p-5 shadow-xl hover:bg-secondary-200 hover:-translate-y-1 transition-all duration-200"
              key={category.name}
            >
              <div className="flex flex-row gap-2">
                <div>
                  <category.icon className="h-6 w-6 text-primary-900" />
                </div>
                <div className="text-lg font-extrabold"> {category.name}</div>
              </div>
              <div>
                <ul className="flex flex-row gap-4 flex-wrap">
                  {category?.skills?.map((eachSkill) => (
                    <li
                      key={eachSkill}
                      className="text-sm bg-secondary-200 rounded-xl p-1 group-hover:bg-white "
                    >
                      {eachSkill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
