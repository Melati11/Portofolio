import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import shop from "../assets/Simply-Shopping.png"
import { color } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: "Portofolio Melati",
    date: "- Oktober 2025 -",
    desc: "A personal portfolio showcasing my projects, skills,and passion for creating impactful digital experiences.",
    tech: ["React", "TailwindCSS"],
    image:"/assets/",
    liveUrl: "",
    github: "",
  },
  {
    id: 2,
    title: "Simply Shopping",
    date: "- March 2023 -",
    desc: "We make international and local shopping easier, fast, secure, and reliable item forwarding service.",
    tech: ["HTML", "CSS", "Javascript", "bootsrap"],
    image: shop,
    liveUrl: "",
    github: "https://github.com/Melati11/Jastip-website",
  }
];

const Portofolio = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed:500,
    slidesToShow: 1,
    slideToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };
  
  return (
      <div className='w-full justify-between h-auto md:h-[450px] px-6 mt-12 md:px-[90px] py-10'>
        <h1 className='text-4xl font-bold text-[#6126d5] text-center'>Portofolio</h1>
            
        <div className='max-w-8xl mt-10 mx-auto'>
          <Slider {...settings}>
            {projects.map((project) => (
              <div key={project.id} className='px-4'>
               <div className='bg-stone-100 shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300'>
                <div className='flex flex-col md:flex-row gap-5'>
                 <div className='md:w-1/2 w-full'>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className='w-full h-64 object-cover' 
                  />
                 </div>

                  <div className='p-5 w-full flex flex-col justify-between'>
                    <h3 className='text-xl font-semibold text-gray-800'>
                      {project.title}
                    </h3>
                    <p className='text-sm text-gray-500 mb-2'>{project.date}</p>
                    <p className='text-gray-700 text-sm mb-3'>
                      {project.desc}
                    </p>

                    <div className='flex flex-wrap gap-2 mb-4'>
                      {project.tech.map((techno, idx) => (
                        <span
                          key={idx}
                          className='bg-[#6126d5]/10 text-blue-950 text-xs font-medium px-3 py-1 rounded-full'
                        >
                          {techno}
                        </span>
                      ))}
                    </div>

                    <div className='flex gap-4 text-sm font-medium'>
                      <a 
                        href={project.liveUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='flex items-center gap-2 text-blue-950 hover:text-blue-900'
                      >
                        <i className='bx bx-globe text-lg'></i>Live Demo
                      </a>

                       <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-700 hover:text-blue-900"
                    >
                      <i className="bx bxl-github text-lg"></i> GitHub
                    </a>
                     </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
  )
}


export default Portofolio