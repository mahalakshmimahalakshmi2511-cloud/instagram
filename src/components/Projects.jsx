import { motion } from "framer-motion";
import data from "../data";
import SectionHeading from "./ui/SectionHeading";
import { FiExternalLink, FiGithub } from "react-icons/fi";

const Projects = () => {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden px-6 md:px-20 py-20 flex items-center justify-center">

      {/* BACKGROUND GLOW */}
      <div className="absolute w-[500px] h-[500px] bg-gradient-to-r from-green-400 to-cyan-400 blur-[120px] opacity-20 top-[-100px] right-[-100px]"></div>

      {/* BIG TEXT */}
      <h1 className="absolute text-[120px] md:text-[180px] font-bold text-white/5 top-10 left-10">
        WORK
      </h1>

      <div className="relative z-10 max-w-7xl w-full">

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <SectionHeading label="Portfolio" title="Featured Projects" />
        </motion.div>

        {/* PROJECTS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {data.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl hover:border-green-400/50 transition-all duration-300"
            >

              {/* IMAGE */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-full transition ${
                      project.live !== "#"
                        ? "bg-green-400 text-black hover:scale-110"
                        : "bg-gray-500 cursor-not-allowed"
                    }`}
                  >
                    <FiExternalLink />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-full transition ${
                      project.github !== "#"
                        ? "bg-white text-black hover:scale-110"
                        : "bg-gray-500 cursor-not-allowed"
                    }`}
                  >
                    <FiGithub />
                  </a>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4">
                  {project.description}
                </p>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 bg-white/10 border border-white/10 text-gray-300 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* FEATURED TAG */}
              {index === 0 && (
                <div className="absolute top-4 left-4 bg-gradient-to-r from-green-400 to-cyan-400 text-black text-xs px-3 py-1 rounded-full font-semibold">
                  Featured
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;