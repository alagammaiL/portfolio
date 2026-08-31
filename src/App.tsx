import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Profile from "./Components/Profile";
import Contact from "./Components/Contact";
export default function App() {
  return (
    <div className="font-josefin max-w-7xl w-full mx-auto  flex flex-col  gap-6  ">
      <div className=" px-2 sm:px-4 md:px-6 lg:px-12">
        <header className="mt-4 w-full" id="top">
          <Header />
          <div className="border-t-2 border-stone-100 mt-4"></div>
        </header>
        <main className="w-full">
          <Profile />
        </main>
      </div>
      <footer className="w-full">
        <div id="contact" className="scroll-mt-24 mt-10">
          <Contact />
        </div>
        <Footer />
      </footer>
    </div>
  );
}
