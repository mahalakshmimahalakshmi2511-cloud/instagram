import { motion } from "framer-motion";
import { useState } from "react";
import data from "../data";
import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";
import { FiPhone } from "react-icons/fi"; // ✅ added phone icon

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // ✅ handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ handle submit (MAIN FIX)
  const handleSubmit = (e) => {
    e.preventDefault(); // ❌ stop page refresh

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${formData.name || "visitor"}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    // 👉 multiple recipients separated by commas
    const recipients = `${data.contact.email}, anotheremail@example.com`;

    const mailtoLink = `mailto:${recipients}?subject=${subject}&body=${body}`;

    // ✅ open default mail client
    window.open(mailtoLink, "_blank");
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-black overflow-hidden px-6 md:px-20 py-20 flex items-center justify-center"
    >
      {/* BACKGROUND */}
      <div className="absolute w-[500px] h-[500px] bg-gradient-to-r from-green-400 to-cyan-400 blur-[120px] opacity-20 top-[-100px] left-[-100px]" />

      {/* TITLE */}
      <h1 className="absolute text-[120px] md:text-[180px] font-bold text-white/5 top-10 right-10 select-none">
        CONTACT
      </h1>

      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 gap-12">
        
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get In{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
              Touch
            </span>
          </h2>

          <div className="h-1 w-20 bg-gradient-to-r from-green-400 to-cyan-400 mb-6"></div>

          <p className="text-gray-400 mb-8 leading-relaxed">
            I’m open to internships, freelance work, and exciting projects.
          </p>

          <div className="space-y-4">
            {/* Email */}
            <a href={`mailto:${data.contact.email}`} className="flex items-center gap-3 text-gray-300 hover:text-green-400">
              <FiMail /> {data.contact.email}
            </a>

            {/* Phone */}
            <a href="tel:7603888344" className="flex items-center gap-3 text-gray-300 hover:text-green-400">
              <FiPhone /> 7603888344
            </a>

            {/* GitHub */}
            <a href={data.contact.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-green-400">
              <FiGithub /> GitHub
            </a>

            {/* LinkedIn */}
            <a href={data.contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-green-400">
              <FiLinkedin /> LinkedIn
            </a>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="text-sm text-gray-400">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full mt-2 p-3 rounded-lg bg-black/40 border border-white/10 text-white"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full mt-2 p-3 rounded-lg bg-black/40 border border-white/10 text-white"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                required
                className="w-full mt-2 p-3 rounded-lg bg-black/40 border border-white/10 text-white"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              className="w-full bg-gradient-to-r from-green-500 to-cyan-500 text-black font-bold py-3 rounded-lg"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>

      <p className="absolute bottom-6 text-gray-500 text-sm text-center w-full">
        © 2026 Mahalakshmi. All rights reserved.
      </p>
    </section>
  );
};

export default Contact;
