import { motion } from "framer-motion";
import profile from "../assets/profile.jpeg";
import resume from "../assets/resume.jpeg";

const About = () => {
  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center px-6 md:px-20 py-20 overflow-hidden">

      {/* GLOW */}
      <div className="absolute w-[500px] h-[500px] bg-gradient-to-r from-green-400 to-cyan-400 blur-[120px] opacity-20 top-[-100px] left-[-100px]" />

      {/* BIG TEXT */}
      <h1 className="absolute text-[120px] md:text-[180px] font-bold text-white/5 top-10 left-10">
        ABOUT
      </h1>

      <div className="relative z-10 max-w-6xl w-full">

        {/* CARD */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -5 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl p-[1px] bg-gradient-to-r from-green-400 via-cyan-400 to-green-400"
        >
          <div className="bg-black rounded-3xl p-8 md:p-12">

            <div className="grid md:grid-cols-2 gap-12 items-center">

              {/* IMAGE */}
              <div className="flex flex-col items-center">

                <div className="relative">
                  <div className="absolute w-[300px] h-[380px] bg-white/5 border border-white/10 rounded-2xl rotate-6"></div>

                  <motion.img
                    src={profile}
                    alt="Profile"
                    initial={{ scale: 0.85, rotate: -6 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="relative w-[300px] h-[380px] object-cover rounded-2xl border border-white/20 shadow-xl"
                  />
                </div>

                {/* UPDATED BADGE */}
                <div className="mt-4 bg-gradient-to-r from-green-400 to-cyan-400 text-black text-xs px-4 py-1.5 rounded-full font-semibold shadow-lg">
                  MERN Stack Developer
                </div>
              </div>

              {/* CONTENT */}
              <div>

                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                  Crafting{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
                    Digital Experiences
                  </span>
                </h2>

                <p className="text-gray-300 mb-4 leading-relaxed">
                  I’m a MERN stack developer passionate about building modern,
                  scalable, and user-friendly web applications.
                </p>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  I work with MongoDB, Express.js, React, and Node.js to build
                  full-stack applications and continuously improve my problem
                  solving and development skills.
                </p>

                {/* STATS */}
                <div className="flex gap-8 mb-8">
                  <div>
                    <h3 className="text-green-400 text-2xl font-bold">6+</h3>
                    <p className="text-gray-400 text-sm">Projects</p>
                  </div>
                  <div>
                    <h3 className="text-cyan-400 text-2xl font-bold">7+</h3>
                    <p className="text-gray-400 text-sm">Skills</p>
                  </div>
                  <div>
                    <h3 className="text-green-400 text-2xl font-bold">2+</h3>
                    <p className="text-gray-400 text-sm">Years</p>
                  </div>
                </div>

                {/* PERFECT TIMELINE */}
                <div className="relative pl-8 border-l border-white/20 space-y-8 mb-8">

                  {[
                    { year: "2024", text: "Started Web Development" },
                    { year: "2025", text: "Built React & Full Stack Projects" },
                    { year: "2026", text: "MERN Stack Developer" },
                  ].map((item, i) => (
                    <div key={i} className="relative">

                      {/* PERFECT CENTER DOT */}
                      <div className="absolute left-[-17px] top-2 w-4 h-4 bg-green-400 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-black rounded-full"></div>
                      </div>

                      <h3 className="text-white font-semibold text-lg">
                        {item.year}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                {/* BUTTONS */}
                <div className="flex gap-4">
                  <a
                    href="#contact"
                    className="px-6 py-3 bg-gradient-to-r from-green-500 to-cyan-500 text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-green-500/40 transition"
                  >
                    Contact Me
                  </a>

                  <a href={resume} target="_blank" rel="noopener noreferrer">
                    <button className="px-6 py-3 bg-white text-black rounded-lg">
                      Resume
                    </button>
                  </a>
                </div>

              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;