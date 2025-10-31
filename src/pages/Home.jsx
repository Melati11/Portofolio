import React from "react";
import profil from "../assets/profil.png";
import { ReactTyped } from "react-typed";

function Home() {
  return (
    <div className="w-full flex flex-col-reverse mt-10 md:mt-10 md:flex-row items-center justify-between h-auto md:h-[450px] px-6 md:px-[90px] py-10 bg-blue-950">
      <div className="w-full md:w-1/2 text-center md:text-left mt-10 md:mt-15">
        <h1 className="text-4xl font-bold text-white">Welcome</h1>
        <h2 className="text-2xl font-semibold mt-2 text-white">
          Hello, I'm Melati Nour Esa
        </h2>
        <h3 className="text-xl mt-2 text-white">
          And I'm a {" "} <span className="text-blue-300 font-semibold"> 
          <ReactTyped
            strings={[
              "Frontend Web Developer",
              "Full-Stack Developer",
            ]}
            typeSpeed={80}    
            backSpeed={50}     
            loop             
          /></span>
        </h3>

        <p className="text-white text-[18px] mt-3">
          Passionate full-stack developer focused on building <br />
          responsive front-end interfaces and efficient back-end systems.
        </p>

        <a
          href="../assets/CV_Melati Nour Esa webdev (2025).pdf"
          download={'CV_Melati Nour Esa webdev (2025).pdf'}
          className="inline-block mt-5 px-5 py-2 border-2 text-white font-semibold rounded-full transition-all"
        >
          Download CV 
        </a>

        <p className="mt-6 text-white font-bold text-[20px]">Let's connect with me!</p>
        <div className="flex justify-center md:justify-start gap-8 mt-2 text-white text-2xl">
          <a href="#" className="hover:text-blue-500 transition-all">
            <i className="bx bxl-facebook"></i>
          </a>
          <a href="#" className="hover:text-blue-500 transition-all">
            <i className="bx bxl-instagram"></i>
          </a>
          <a href="#" className="hover:text-blue-500 transition-all">
            <i className="bx bxl-linkedin"></i>
          </a>
          <a href="#" className="hover:text-blue-500 transition-all">
            <i className="bx bxl-github"></i>
          </a>
        </div>
      </div>

      <div className="relative w-[250px] h-[250px] md:w-[300px] md:h-[300px]">
        <div className="absolute inset-0 rounded-full bg-white"></div>
        <img
          src={profil}
          alt="Foto aku"
          className="absolute inset-0 w-full h-full rounded-full object-cover"
        />
      </div>
    </div>
  );
}

export default Home;