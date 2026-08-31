import { EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/solid";
export default function Contact() {
  return (
    <div className="bg-secondary-400 p-12 relative  grid grid-cols-1 sm:grid-cols-[80px_auto] md:grid-cols-[100px_auto] lg:grid-cols-[0.5fr_1fr_2fr] gap-4 lg:gap-10 items-center justify-center">
      <img src="/rocket.png" className="w-10 md:w-20 h-auto " />
      <div className="absolute inset-0 bg-linear-to-b from-primary-500/20 to-primary-900/80" />
      <div className="relative z-20 flex flex-col items-start justify-center text-stone-50 ">
        <div className=" text-2xl font-bold opacity-100">
          Lets work together 🤝
        </div>
        <div className="text-sm">
          I'm currently open to exciting opportunities .
        </div>
        <div className="text-sm">Feel free to reach out !</div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 sm:col-span-2 md:grid-cols-3 md:col-span-2 lg:col-span-1  lg:grid-cols-3 items-center justify-center  relative z-20 gap-5 lg:gap-10">
        <div className="flex flex-col gap-1 h-full  bg-secondary-200 rounded-lg py-2 px-4   hover:shadow-xl transition-colors duration-700">
          <div className="my-2">
            <EnvelopeIcon className="w-6 h-6 text-primary-900" />
          </div>
          <div className="font-bold">Email</div>
          <div className="break-all font-medium text-xs text-stone-700">
            alagulakshmanan10398@gmail.com
          </div>
        </div>
        <div className="flex flex-col gap-1 h-full  bg-secondary-200 rounded-lg py-2 px-4   hover:shadow-xl transition-colors duration-700">
          <div className="my-2">
            <PhoneIcon className="w-6 h-6 text-primary-900" />
          </div>
          <div className="font-bold">Phone</div>
          <div className="break-all font-medium text-xs text-stone-700">
            +91 8870841245
          </div>
        </div>
        <div className="flex flex-col gap-1 h-full bg-secondary-200 rounded-lg py-2 px-4   hover:shadow-xl transition-colors duration-700">
          <div className="my-2">
            <MapPinIcon className="w-6 h-6 text-primary-900" />
          </div>
          <div className="font-bold">Location</div>
          <div className="break-all font-medium text-xs text-stone-700">
            Thanjavur
          </div>
          <div className="break-all font-medium text-xs text-stone-700">
            TamilNadu, India.
          </div>
        </div>
      </div>
    </div>
  );
}
