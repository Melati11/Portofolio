import { useState } from "react";
import "boxicons/css/boxicons.min.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menus = [
    { name: "About", link: "#home" },
    { name: "What I Learn?", link: "#resume" },
    { name: "Experience", link: "#experience" },
    { name: "Portofolio", link: "#portofolio" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-blue-950 text-white shadow-md z-[100]">
      <div className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
        <h1 className="text-lg font-bold">Portfolio Website</h1>

        <nav className="hidden md:flex gap-8">
          {menus.map((menu, i) => (
            <a
              key={i}
              href={menu.link}
              className="text-white text-[16px] font-medium hover:text-blue-400 transition-all duration-300"
            >
              {menu.name}
            </a>
          ))}
        </nav>

        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <i
            className={`bx ${
              isOpen ? "bx-x" : "bx-menu"
            } text-3xl text-white transition-all duration-300`}
          ></i>
        </button>
      </div>

      <div
        className={`${
          isOpen ? "flex" : "hidden"
        } md:hidden flex-col items-center bg-white py-4 gap-4 animate-slideDown`}
      >
        {menus.map((menu, i) => (
          <a
            key={i}
            href={menu.link}
            onClick={() => setIsOpen(false)} 
            className="text-blue-950 text-[16px] font-medium hover:text-blue-700 transition-all duration-300"
          >
            {menu.name}
          </a>
        ))}
      </div>
    </header>
  );
};

export default Navbar;
