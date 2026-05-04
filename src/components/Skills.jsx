import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";

const skillsData = [
  { name: "HTML", level: 100 },
  { name: "CSS", level: 100 },
  { name: "JavaScript", level: 90 },
  { name: "React", level: 85 },
  { name: "Node.js", level: 75 },
   { name: "Express.js", level: 75, type: "backend" },
  { name: "MongoDB", level: 75 },
  { name: "Tailwind", level: 85 },
];

const Skills = () => {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center px-6 md:px-20 py-20">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute w-[400px] h-[400px] bg-gradient-to-r from-green-400 to-cyan-400 blur-[120px] opacity-20 top-[-100px] right-[-100px]"></div>

      {/* BIG TEXT */}
      <h1 className="absolute text-[120px] md:text-[180px] font-bold text-white/5 top-10 left-10 select-none">
        SKILLS
      </h1>

      <div className="relative z-10 max-w-5xl w-full">

        {/* TITLE */}
        <motion.div initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }}>
          <SectionHeading label="Capabilities" title="My Skills" />
        </motion.div>

        {/* MAIN CARD */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">

          <div className="grid md:grid-cols-2 gap-10">

            {/* LEFT - PROGRESS BARS */}
            <div className="space-y-6">
              {skillsData.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-300">{skill.name}</span>
                    <span className="text-gray-400 text-sm">
                      {skill.level}%
                    </span>
                  </div>

                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1 }}
                      className="h-full bg-gradient-to-r from-green-400 to-cyan-400 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* RIGHT - SKILL CARDS */}
            <div className="grid grid-cols-2 gap-4">
              {skillsData.map((skill, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.08, rotate: 1 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-6 text-center backdrop-blur-md hover:border-green-400/40 transition duration-300"
                >
                  <h3 className="text-white font-semibold text-lg">
                    {skill.name}
                  </h3>
                  <p className="text-gray-400 text-sm mt-2">
                    {skill.level}% proficiency
                  </p>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;