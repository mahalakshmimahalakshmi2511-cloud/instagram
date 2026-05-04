// IMPORT IMAGES
import travel from "./assets/travel.jpg";
import insta from "./assets/insta.jpg";
import music from "./assets/music.jpg";
import hospital from "./assets/hospital.jpg";
import store from "./assets/store.jpg";        // ✅ ADD THIS
import cookbook from "./assets/cookbook.jpg";  // ✅ ADD THIS

const data = {
  name: "Mahalakshmi",
  role: "MERN Stack Developer",
  description:
    "3rd year student passionate about building modern web applications. Specializing in full-stack development with React, Node.js, Express, and MongoDB.",

  about:
    "I am a 3rd year student with a passion for web development. I love creating responsive, interactive web applications and learning new technologies every day.",

  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
  ],

  projects: [
    {
      id: 1,
      title: "Travel Booking Website",
      description:
        "A modern travel booking platform with search, filter, and booking functionality.",
      tech: ["React", "HTML","CSS", "JavaScript"],
      live: "https://shimmering-licorice-7518b8.netlify.app",
      github: "https://shimmering-licorice-7518b8.netlify.app",
      image: travel,
    },
    {
      id: 2,
      title: "Instagram Clone",
      description:
        "Full-stack social media application with user authentication, posts, and real-time interactions.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      live: "#",
      github: "#",
      image: insta,
    },
    {
      id: 3,
      title: "Music Website",
      description:
        "Beautiful music streaming platform with responsive design and smooth animations.",
      tech: ["HTML", "CSS", ],
      live: "https://mahalakshmimahalakshmi2511-cloud.github.io/music/",
      github: "https://mahalakshmimahalakshmi2511-cloud.github.io/music/",
      image: music,
    },
    {
      id: 4,
      title: "Hospital Management System",
      description:
        "Complete hospital management system with patient records, appointments, and staff management.",
      tech: ["HTML", "CSS", "JavaScript"],
      live:
        "https://mahalakshmimahalakshmi2511-cloud.github.io/hospital-and-patientss",
      github:
        "https://mahalakshmimahalakshmi2511-cloud.github.io/hospital-and-patientss/",
      image: hospital,
    },

    // ✅ NEW PROJECT
    {
      id: 5,
      title: "Store Manager",
      description:
        "A smart inventory and billing system to manage products, stock, and sales efficiently.",
      tech: ["HTML", "css", "javascript"],
      live: " https://mahalakshmimahalakshmi2511-cloud.github.io/store-manager/",
      github: " https://mahalakshmimahalakshmi2511-cloud.github.io/store-manager/",
      image: store,
    },

    // ✅ NEW PROJECT
    {
      id: 6,
      title: "Cookbook",
      description:
        "A recipe web app where users can explore, save, and create delicious dishes.",
      tech: ["HTML", "javascript", "CSS"],
      live: "https://mahalakshmimahalakshmi2511-cloud.github.io/cookbooks/",
      github: "https://mahalakshmimahalakshmi2511-cloud.github.io/cookbooks/",
      image: cookbook,
    },
  ],

  contact: {
    email: "mahalakshmimahalakshmi2511@gmail.com",
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/mahalakshmi-m-9a51a9379",
  },
};

export default data;