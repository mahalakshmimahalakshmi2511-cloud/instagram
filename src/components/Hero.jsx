import { motion } from "framer-motion";
import data from "../data";
import profile from "../assets/profile.jpeg";
import Button from "./ui/Button";

const Hero = () => {
  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black text-white flex items-center justify-center relative overflow-hidden px-6 py-20">
      {/* Background Blur Elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>

      <motion.div
        className="relative z-10 max-w-5xl w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="flex flex-col justify-center"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <motion.p
              className="text-lg text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400 font-semibold mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {data.role}
            </motion.p>

            <motion.h1
              className="text-5xl md:text-6xl font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Hey, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-cyan-400 to-blue-500">
                {data.name}
              </span>
            </motion.h1>

            <motion.p
              className="text-xl text-gray-300 mb-8 leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              {data.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Button href="#projects" className="px-8 py-4" variant="primary">
                View Projects
              </Button>
              
            </motion.div>
          </motion.div>

          {/* Profile Image with Floating Animation */}
          <motion.div
            className="flex justify-center md:justify-end"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <motion.div
              className="relative w-80 h-80"
              animate={floatingVariants.animate}
            >
              {/* Rotating Ring 1 */}
              <motion.div
                className="absolute inset-0 border-3 border-transparent border-t-green-400 border-r-cyan-400 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              ></motion.div>

              {/* Rotating Ring 2 */}
              <motion.div
                className="absolute inset-8 border-2 border-transparent border-b-green-400 border-l-cyan-400 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              ></motion.div>

              {/* Profile Image */}
              <motion.div
                className="absolute inset-12 rounded-full overflow-hidden backdrop-blur-xl bg-gradient-to-br from-green-500/20 to-cyan-500/20 border-2 border-white/10 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={profile}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Glow Effect */}
              <motion.div
                className="absolute -inset-4 bg-gradient-to-r from-green-500/30 to-cyan-500/30 rounded-full blur-2xl -z-10"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              ></motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;