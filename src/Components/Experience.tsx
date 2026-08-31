import {
  AcademicCapIcon,
  WrenchScrewdriverIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/solid";
import { v4 as uuidv4 } from "uuid";

const exprienceDetails = [
  {
    id: 1,
    name: "Softnova Technology(Remote)",
    role: "Software Developer",
    year: "March 2025 - June-2026",
    iconName: CodeBracketIcon,
    description: [
      "Developed and maintained React.js applications and reusable UI components.",
      "Implemented Redux Toolkit state management and REST API integration.",
      "Optimized responsive UI performance across desktop and mobile devices.",
    ],
  },
  {
    id: 2,
    name: "Purpleslate(Chennai)",
    role: "Technology Engineer",
    year: "June 2019 - Dec 2021 ",
    iconName: WrenchScrewdriverIcon,
    description: [
      "Built frontend modules for an insurance portal used by 555,000+ agents.",
      "Developed 60+ responsive landing pages using React.js, HTML5, CSS3, and JavaScript.",
      "Integrated APIs and improved cross-browser UI performance.",
    ],
  },
  {
    id: 3,
    name: "Purpleslate(Chennai)",
    role: "Intern",
    year: "Dec 2018 - May 2019 ",
    iconName: AcademicCapIcon,
    description: [
      "Converted a web application into a hybrid mobile application using Apache Cordova.",
      "Learned React.js and contributed to live client projects.",
      "Assisted senior developers with debugging and UI enhancements.",
    ],
  },
];
export default function Experience() {
  return (
    <div>
      <h1 className="uppercase font-extrabold text-secondary-900 my-3 md:my-6">
        Experience
      </h1>

      <div className="flex flex-col gap-4">
        {exprienceDetails.map((exp) => {
          const { id, name, role, year, description } = exp;
          return (
            <div
              key={id}
              className="grid grid-rows-1 md:grid-cols-[auto_220px_160px_minmax(0,1fr)] gap-3 md:gap-6 items-start hover:bg-secondary-200 p-5 hover:rounded-lg hover:shadow-xl transition-colors duration-700"
            >
              <div className="rounded-full bg-primary-900 w-8 h-8 flex items-center justify-center">
                <exp.iconName className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col items-start justify-center">
                <div className="font-extrabold">{role}</div>
                <div className="text-sm font-extrabold text-secondary-900">
                  {name}
                </div>
              </div>
              <div className="text-xs text-secondary-900 font-bold flex items-start justify-start md:items-end md:justify-center">
                {year}
              </div>

              <ul className="list-disc flex flex-col items-start justify-center">
                {description.map((eachdesc) => {
                  return (
                    <li className="text-sm text-stone-800" key={uuidv4()}>
                      {eachdesc}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
