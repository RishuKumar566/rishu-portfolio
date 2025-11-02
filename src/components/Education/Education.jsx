import React from "react";
import { motion } from "framer-motion";
import { education } from "../../constants"; // Import your education data

// Background bubble component
const BubblesBackground = () => {
  const bubbles = Array.from({ length: 15 }); // Number of bubbles

  return (
    <div className="absolute inset-0 overflow-hidden z-0">
      {bubbles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-purple-400/20 rounded-full blur-xl"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: Math.random() * 1.2 + 0.5,
            opacity: 0.3,
          }}
          animate={{
            y: [null, Math.random() * -800],
            x: [null, Math.random() * window.innerWidth],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          style={{
            width: Math.random() * 100 + 40,
            height: Math.random() * 100 + 40,
            left: Math.random() * 100 + "vw",
            bottom: Math.random() * 100 + "vh",
          }}
        ></motion.div>
      ))}
    </div>
  );
};

const Education = () => {
  return (
    <section
      id="education"
      className="relative py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3 overflow-hidden"
    >
      {/* Animated background bubbles */}
      <BubblesBackground />

      {/* Section Title */}
      <motion.div
        className="text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-300 mt-4 text-lg font-semibold">
          My education has been a journey of learning and development. Here are
          the details of my academic background.
        </p>
      </motion.div>

      {/* Education Timeline */}
      <div className="relative z-10">
        {/* Vertical line */}
        <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 bg-white/40 h-full"></div>

        {/* Education Entries */}
        {education.map((edu, index) => (
          <motion.div
            key={edu.id}
            className={`flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
            }`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Timeline Circle */}
            <motion.div
              className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center items-center z-10"
              whileHover={{ scale: 1.1, rotate: 10 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <img
                src={edu.img}
                alt={edu.school}
                className="w-full h-full object-cover rounded-full"
              />
            </motion.div>

            {/* Content Section */}
            <motion.div
              className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl shadow-2xl border border-white/30 bg-gray-900/80 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ${
                index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"
              } sm:ml-44 sm:mr-44 ml-8 transform transition-transform duration-300 hover:scale-105`}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center space-x-6">
                {/* School Logo */}
                <motion.div
                  className="w-24 h-16 bg-white rounded-md overflow-hidden shadow-lg"
                  whileHover={{ rotate: 5 }}
                >
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Degree and Info */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <h4 className="text-sm text-gray-300">{edu.school}</h4>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">{edu.date}</p>
                </div>
              </div>

              <p className="mt-4 text-gray-400 font-bold">Grade: {edu.grade}</p>
              <p className="mt-4 text-gray-400">{edu.desc}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
