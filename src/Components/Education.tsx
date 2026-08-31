import { AcademicCapIcon } from "@heroicons/react/24/solid";
export default function Education() {
  return (
    <div>
      <h1 className="uppercase font-extrabold text-secondary-900 my-6">
        Education
      </h1>
      <div className="flex flex-col md:flex-row gap-3 md:gap-6 items-start">
        <div>
          <AcademicCapIcon className="w-8 h-8 text-primary-900" />
        </div>
        <div>
          <div className="font-extrabold">
            B.E. Computer Science Engineering
          </div>
          <div className="text-sm font-extrabold text-secondary-900">
            Anna University-Chennai
          </div>
        </div>
        <div className="text-xs text-secondary-900 font-bold">2015 - 2019</div>
      </div>
    </div>
  );
}
