import React from 'react'
import { motion } from 'framer-motion'
import sman from "../assets/SMAN.png"
import unsika from "../assets/unsika.png"
import bem from "../assets/BEM.png"
import hicoll from "../assets/hicolleagues.png"

const education = [
  {
    id: 1,
    title: "Universitas Singaperbangsa Karawang",
    subtitle: "S-1 Information Systems",
    date: "(2021 - 2025)",
    image: unsika,
    desc: "GPA: 3.83",
  },
  {
    id: 2,
    title: "SMA Negeri 14 Bekasi",
    subtitle: "Math & Science Major",
    date: "(2017 - 2020)",
    image: sman,
    desc: "Final Grade: 86,24",
  }
]

function Experience() {
  return (
  <div className="w-full py-16 px-6 md:px-[90px] bg-blue-950">
    <h1 className="text-4xl font-bold text-white text-center">Experience</h1>

  {/* ===== EDUCATION (kiri) ===== */}
  <motion.div 
    className="flex md:justify-start justify-center mt-12"
    initial={{ opacity: 0, x: -100 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: false, amount: 0.2 }}  
    >
    <div className="max-w-2xl w-full">
      <h2 className="text-2xl font-semibold mt-2 text-white">Education</h2>
      {education.map((educate) => (
        <div
          key={educate.id}
          className="bg-stone-100 shadow-md rounded-2xl flex mt-5 gap-4 px-5 py-2 items-center"
        >
          <img
            src={educate.image}
            alt={educate.title}
            className="w-24 h-24 object-contain"
          />
          <div>
            <h3 className="text-xl font-semibold text-gray-800">{educate.title}</h3>
           <div className='flex gap-70'> 
            <p className="text-sm text-gray-500">{educate.subtitle}</p>
            <p className="text-sm text-gray-500 mb-2">{educate.date}</p>
           </div> 
            <p className="text-gray-700 text-sm mt-2">{educate.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </motion.div>

  {/* ===== INTERNSHIP (kanan) ===== */}
  <motion.div 
    className="flex md:justify-end justify-center mt-10"
    initial={{ opacity: 0, x: 100 }}   
    whileInView={{ opacity: 1, x: 0 }} 
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: false, amount: 0.2 }}>
    <div className="max-w-2xl">
      <h2 className="text-2xl font-semibold mt-2 text-white text-right">Organization</h2>
      <div className="bg-stone-100 shadow-md rounded-2xl flex mt-5 gap-4 px-5 py-8">
        <img
          src={bem}
          alt="organization"
          className="w-24 h-24 object-contain"
        />
        <div>
          <h3 className="text-xl font-semibold text-gray-800">Student Executive Board (BEM)</h3>
          <p className="text-sm text-gray-500">Staff of Departmen Media</p>
          <p className="text-sm text-gray-500 mb-2">(Jan – Des 2024)</p>
          <hr />
          <ul className="list-disc text-gray-700 space-y-1 mt-3">
            <li>Responsible for handling design requests such as pamphlets, banners, and visual content from various departments or divisions.</li>
            <li>Responsible for designing concept layouts for monthly Instagram feed content.</li> 
            <li>Responsible for documenting all activities conducted by the Student Executive Board.</li>
          </ul>
        </div>
      </div>
    </div>
  </motion.div>

  <motion.div 
    className="flex md:justify-start justify-center mt-10"
    initial={{ opacity: 0, x: -100 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: false, amount: 0.2 }} 
    >
    <div className="max-w-2xl">
      <h2 className="text-2xl font-semibold mt-2 text-white">Internship</h2>
      <div className="bg-stone-100 shadow-md rounded-2xl flex mt-5 gap-4 px-5 py-8">
        <img
          src={hicoll}
          alt="organization"
          className="w-24 h-24 object-contain"
        />
        <div>
          <h3 className="text-xl font-semibold text-gray-800">HiColleagues</h3>
          <p className="text-sm text-gray-500">Full Stack Web Developer</p>
          <p className="text-sm text-gray-500 mb-2">(Feb – Jun 2024)</p>
          <hr />
          <ul className="list-disc text-gray-700 space-y-1 mt-3">
            <li>Responsible as a frontend developer focused on updating the company’s website interface using Vue.js and collaborating with the UI/UX team. </li>
            <li>Designed an efficient and secure website database architecture.</li> 
            <li>Performed API integration on the frontend.</li>
            <li>Created several new API endpoints on the backend to enable communication with the frontend.</li>
          </ul>
        </div>
      </div>
    </div>
  </motion.div>
</div>

  )
}

export default Experience