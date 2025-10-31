import React from "react";
import Technical from "../assets/Technical.png";
import Design from "../assets/Design.png";
import Avatar from "../assets/Avatar.png";
import html from "../assets/html.png";
import Css from "../assets/Css.png";
import reactslib from "../assets/React.png";
import tailwind from "../assets/Tailwind.png";
import bootstrap from "../assets/Bootstrap.png";
import nodejs from "../assets/Nodejs.png";
import mongodb from "../assets/Mongodb.png";
import vue from "../assets/Vue.png";
import golang from "../assets/Golang.png";
import php from "../assets/PHP.png";
import python from "../assets/Python.png";

function Resume() {

  
  return (
    <div className="px-4 sm:px-6 lg:px-10">
      <h1 className="text-4xl font-bold text-[#6126d5] mt-18 text-center">
        What I learn?
      </h1>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-5 mt-10 mb-7 flex-wrap">
        <div className="bg-stone-100 px-7 py-7 border-2 border-[#6126d5] rounded-md shadow-xl/20 w-full sm:w-[300px] hover:scale-105 cursor-pointer transition-all">
          <div className="w-[120px] sm:w-[150px] mx-auto">
            <img src={Technical} alt="" />
          </div>
          <h3 className="text-lg sm:text-xl mt-2 text-black font-bold text-center">
            Technical
          </h3>
          <p className="text-center text-[13px] mt-3 leading-relaxed">
            Clean, modular, and scalable code built <br /> for peak performance
            and lightning-fast <br /> load times, following best practices{" "}
            <br /> for robust and maintainable systems.
          </p>
        </div>

        <div className="bg-stone-100 px-7 py-7 border-2 border-[#6126d5] rounded-md shadow-xl/20 w-full sm:w-[300px] hover:scale-105 cursor-pointer transition-all">
          <div className="w-[120px] sm:w-[139px] mx-auto">
            <img src={Design} alt="" />
          </div>
          <h3 className="text-lg sm:text-xl mt-3 text-black font-bold text-center">
            Design
          </h3>
          <p className="text-center text-[13px] mt-3 leading-relaxed">
            Design with balanced layouts and polished <br /> interfaces that
            make the app professional.
          </p>
        </div>

        <div className="bg-stone-100 px-7 py-7 border-2 border-[#6126d5] rounded-md shadow-xl/20 w-full sm:w-[300px] hover:scale-105 cursor-pointer transition-all">
          <div className="w-[130px] sm:w-[170px] mx-auto">
            <img src={Avatar} alt="" />
          </div>
          <h3 className="text-lg sm:text-xl mt-2 text-black font-bold text-center">
            User-friendly
          </h3>
          <p className="text-center text-[13px] mt-3 leading-relaxed">
            Clear navigation, smooth interactions, <br />
            and accessibility that lets anyone use the app <br /> without
            hassle.
          </p>
        </div>
      </div>

      <div className="my-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#6126d5] mt-18 text-center">
          Skills
        </h1>
       <div className="mt-10 mx-auto w-[100%] sm:w-[80%] md:w-[70%] lg:w-[60%] overflow-hidden whitespace-nowrap relative border-[#ffffff] py-4">
        <div className="absolute top-0 left-0 w-10 sm:w-16 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
         <div className="absolute top-0 right-0 w-10 sm:w-16 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
        <div className="flex gap-8 scroll-animate min-w-max">
         {[html, Css, reactslib, tailwind, bootstrap, nodejs, mongodb, vue, golang, php, python,
        html, Css, reactslib, tailwind, bootstrap, nodejs, mongodb, vue, golang, php, python
      ].map((img, i) => (
          <img 
          key={i}
          src={img}
          alt="skill logo"
          className="w-[80px] sm:w-[100px] h-[80px] sm:h-[100px] object-contain inline-block px-2  transition-transform duration-300 hover:scale-110"
          />
        ))}
        </div>
        </div>
      </div>
    </div>
  );
}

export default Resume;
