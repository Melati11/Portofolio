import React, { useState } from 'react'
import { MdLocationPin, MdEmail} from "react-icons/md";
import { BsTelephoneFill } from "react-icons/bs";
import { motion, AnimatePresence } from 'framer-motion'
import emailJs from 'emailjs-com'


const logos = [
  {
    icon: MdLocationPin,
    name: "Bekasi, Indonesia"
  },
  {
    icon: MdEmail,
    name: "Melatijbg@gmail.com"
  },
  {
    icon: BsTelephoneFill,
    name: "+6289512166527"
  }
]

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    emailJs.sendForm (
      "service_hi264vv",
      "template_yzwse7t",
      e.target,
      "8bjmDb1h-dBTOhrrH"
    );

     setTimeout(() => {
      setIsSuccess(true); 
      setFormData({ name: "", email: "", message: "" });
    }, 800);
  };
  
  const closePopup = () => setIsSuccess(false);

  return (
    <div className="w-full py-16 px-10 md:px-[90px] bg-blue-950 mt-20">
      <h1 className="text-4xl font-bold text-white text-center">Contact</h1>

      <div className='flex flex-col md:flex-row justify-between gap-16'>
      <motion.div
        className=" md:justify-start justify-center mt-12"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.2 }}  
    >
        <h1 className='text-3xl font-bold text-white mt-15'>Get In Touch With Me</h1>
        <p className='mt-5 text-white'>Fresh Graduate from Singaperbangsa Karawang University, majoring in Information Systems.
        <br /> I have good problem solving and teamwork skills. 
        <br />I am also interested Full Stack Development and Design Grafis.</p>
        
        <div className="flex flex-col justify-center md:justify-start gap-6 mt-6 text-white">
         {logos.map((logo, i) => {
           const Icon = logo.icon;
           return (
          <div key={i} className="flex items-center gap-1 text-white">
            <Icon className="text-2xl" /> 
          <span className="text-base">{logo.name}</span>
         </div>
          );
        })}
        </div>
      </motion.div>

      <motion.div
        className="flex md:justify-end justify-center mt-10"
        initial={{ opacity: 0, x: 100 }}   
        whileInView={{ opacity: 1, x: 0 }} 
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.2 }}>
         <form onSubmit={handleSubmit} className='flex flex-col gap-6 px-10 py-8 rounded-2xl bg-white shadow-lg w-full md:w-[500px]'>
           <div className="flex flex-col">
              <label htmlFor="name" className="text-gray-700 font-medium mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="email" className="text-gray-700 font-medium mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="message" className="text-gray-700 font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-40"
                required
              />
            </div>

            <button
              type="submit"
              className="bg-blue-950 text-white rounded-lg py-3 text-lg font-semibold hover:bg-blue-900 transition-colors duration-300"
            >
              Send Message
            </button>
        </form>
      </motion.div>
      </div>
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-8 rounded-2xl shadow-2xl text-center max-w-sm mx-4"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-blue-950 mb-2">Success!</h2>
              <p className="text-gray-700 mb-4">Your message has been sent successfully 🎉</p>
              <button
                onClick={closePopup}
                className="bg-blue-950 text-white px-6 py-2 rounded-lg hover:bg-blue-900 transition-colors duration-300"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Contact;