import Logo from "./Logo";
import Navigation from "./Navigation";
import ResumeButton from "./ResumeButton";
export default function Header() {
  return (
    <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 md:grid-cols-[minmax(0,1fr)_2fr_minmax(0,1fr)] md:gap-10">
      <Logo />
      <div className="hidden flex-row items-center md:flex">
        <Navigation />
      </div>
      <ResumeButton />
    </div>
  );
}
