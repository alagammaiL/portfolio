import {
  CalendarDaysIcon,
  UserGroupIcon,
  CheckBadgeIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";
export default function About() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-secondary-900 text-xs uppercase font-extrabold">
        About me
      </h2>
      <div className="grid  grid-cols-1  xl:grid-cols-[1fr_auto] gap-4 ">
        <div className="font-bold">
          <p className="text-lg md:text-2xl">Passionate About creating </p>
          <p className="text-lg md:text-2xl">
            <span className="text-secondary-900">clean</span> and{" "}
            <span className="text-secondary-900">efficient</span> code.
          </p>
          <div className="text-xs md:text-sm text-stone-600">
            I enjoy building user-friendly, responsive and performant
            applications with a focus on clean code, reusablity and great user
            experience
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-4 md:gap-10 ">
          <div className="flex flex-col gap-4 bg-secondary-100 p-4 rounded-xl shadow-md ">
            <div className="bg-secondary-200 w-10 h-10 rounded-full flex items-center justify-center">
              <CalendarDaysIcon className="h-6 w-6 text-primary-900" />
            </div>
            <div className="flex flex-col ">
              <p className="text-2xl font-extrabold">3+</p>
              <p className="text-xs font-bold">Years Experience</p>
              <p className="text-xs text-stone-600">Fullstack Development</p>
            </div>
          </div>
          <div className="flex flex-col gap-4 bg-secondary-100 p-4 rounded-xl shadow-md">
            <div className="bg-secondary-200 w-10 h-10 rounded-full flex items-center justify-center">
              <UserGroupIcon className="h-6 w-6  text-primary-900" />
            </div>
            <div className="flex flex-col ">
              <p className="text-2xl font-extrabold">15+</p>
              <p className="text-xs font-bold">Projects Completed</p>
              <p className="text-xs text-stone-600">Personal and Client Work</p>
            </div>
          </div>
          <div className="flex flex-col gap-4 bg-secondary-100 p-4 rounded-xl shadow-md">
            <div className="bg-secondary-200 w-10 h-10 rounded-full flex items-center justify-center">
              <CheckBadgeIcon className="h-6 w-6  text-primary-900" />
            </div>
            <div className="flex flex-col ">
              <p className="text-2xl font-extrabold">555K+</p>
              <p className="text-xs font-bold">Agents Impacted</p>
              <p className="text-xs text-stone-600">Insurance Portal</p>
            </div>
          </div>
          <div className="flex flex-col gap-4 bg-secondary-100 p-4 rounded-xl shadow-md">
            <div className="bg-secondary-200 w-10 h-10 rounded-full flex items-center justify-center">
              <AcademicCapIcon className="h-6 w-6  text-primary-900" />
            </div>
            <div className="flex flex-col ">
              <p className="text-xs font-bold">Always </p>
              <p className="text-xs font-bold">Learning</p>
              <p className="text-xs text-stone-600">Exploring New Tech</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
