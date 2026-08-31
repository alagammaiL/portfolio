import Logo from "./Logo";
import Navigation from "./Navigation";
import ResumeButton from "./ResumeButton";
export default function Header() {
  return (
    <div className="grid grid-cols-[1fr_2fr_1fr] relative gap-10 ">
      <Logo />
      <div className="flex flex-row items-center ">
        <Navigation />
      </div>
      <ResumeButton />
    </div>
  );
}
