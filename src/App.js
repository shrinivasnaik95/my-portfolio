import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, Download, X, Award, GraduationCap } from "lucide-react";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "SQL",
    "MongoDB",
    "Java",
    "Git",
    "Firebase",
  ];

  const projects = [
    {
  title: "CrowdFund – Crowdfunding Platform",
  desc: "Developed a full-stack crowdfunding web application using React.js, Spring Boot, and MySQL that allows users to create fundraising campaigns and contribute securely to campaigns created by others. Implemented JWT-based authentication and authorization for secure user access, integrated Razorpay Payment Gateway for online payment processing and payment verification, and added real-time campaign progress tracking with automatic status updates. Built email notification functionality using JavaMailSender to send account verification emails and contribution confirmation messages. Designed responsive user interfaces with Bootstrap and implemented RESTful APIs for campaign management, contributions, and transaction handling.",
},

    {
      title: "Human Eye Disease Prediction",
      desc: "Developed a Machine Learning project using Python and Convolutional Neural Networks (CNN) to predict human eye diseases from OCT scan images. Integrated TensorFlow for model training and layer management, used Firebase Authentication to securely store user credentials, and built the web interface using Streamlit. The system generates disease predictions and automatically sends detailed reports and recommendations to users via email.",
    },
    {
      title: "Taazakhabar News App",
      desc: "Built a News Application using Java by integrating and combining 5 global news channels including CNN, BBC, Fox News, Sky Sports, Sky News, along with a local channel Public TV to deliver news in a single platform.",
    },
    {
      title: "Tic Tac Toe Game",
      desc: "Created an interactive web-based Tic Tac Toe game using HTML, CSS, and JavaScript featuring a 2×2 multiplayer gameplay interface with win‑checking logic.",
    },
    {
      title: "Stone Paper Scissor Game",
      desc: "Developed a Stone Paper Scissor game to play against the computer using HTML, CSS, and JavaScript with random computer moves and score tracking.",
    },
    {
      title: "Text Utils (React)",
      desc: "Built a simple React web application to manipulate text such as converting to uppercase/lowercase, copy‑paste functionality, and counting number of words and characters.",
    },
    {
      title: "News Web App (React)",
      desc: "Developed a real‑time News Website using React by generating an API key from an official news provider and fetching live news data dynamically.",
    },
  ];

  const certificates = [
    {
      title: "Deloitte Job Simulation Certificate",
      pdf: "/cert1.pdf",
    },
    {
      title: "NPTEL Java Certificate",
      pdf: "/cert2.pdf",
    },
    {
      title: "EXCELR Java DSA Certificate",
      pdf: "/cert3.pdf",
    },
    {
      title: "JavaScript Certificate",
      pdf: "/cert4.pdf",
    },
    {
      title: "Internpe Internship Completion",
      pdf: "/cert5.pdf",
    },
  ];

  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black text-white min-h-screen font-sans">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-black/40 backdrop-blur-md z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-bold text-purple-400">Shrinivas Naik</h1>

          <div className="flex gap-6 text-sm">
            <a href="#about" className="hover:text-purple-400">About</a>
            <a href="#education" className="hover:text-purple-400">Education</a>
            <a href="#skills" className="hover:text-purple-400">Skills</a>
            <a href="#experience" className="hover:text-purple-400">Experience</a>
            <a href="#projects" className="hover:text-purple-400">Projects</a>
            <a href="#certificates" className="hover:text-purple-400">Certificates</a>
            <a href="#contact" className="hover:text-purple-400">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO WITH PHOTO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">

        <motion.img
          src="/profile.jpg"
          alt="Profile"
          className="w-60 h-50 rounded-full border-4 border-purple-500 shadow-xl mb-6 object-cover"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        />

        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Shrinivas Naik
        </motion.h1>

        <motion.h2
          className="text-xl md:text-2xl text-gray-300 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Java Full Stack Intern at Echobrains
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="flex gap-4"
        >
          <a
  href="/Shrinivas_Naik_Resume.pdf"
  download
  className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg"
>
  <Download size={18} /> Resume
</a>

          <a href="#contact" className="border border-purple-500 px-6 py-3 rounded-xl hover:bg-purple-600 shadow-lg">
            Contact Me
          </a>
        </motion.div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-purple-400 text-center flex items-center justify-center gap-2">
          <GraduationCap /> Education
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* 10th */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-black/40 p-6 rounded-2xl border border-purple-500/20 shadow-lg"
          >
            <h3 className="text-purple-300 font-semibold text-lg mb-2">
              10th Standard
            </h3>
            <p className="text-gray-400 text-sm">
              School Name: KMS Sankeshwar
            </p>
            <p className="text-gray-400 text-sm">
              Percentage: 88.48%
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Year of Passing: 2020
            </p>
          </motion.div>

          {/* 12th */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-black/40 p-6 rounded-2xl border border-purple-500/20 shadow-lg"
          >
            <h3 className="text-purple-300 font-semibold text-lg mb-2">
              12th / PUC
            </h3>
            <p className="text-gray-400 text-sm">
              College Name: Govt PU College, Majalatti
            </p>
            <p className="text-gray-400 text-sm">
              Percentage: 79.6%
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Year of Passing: 2022
            </p>
          </motion.div>

          {/* Degree */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-black/40 p-6 rounded-2xl border border-purple-500/20 shadow-lg"
          >
            <h3 className="text-purple-300 font-semibold text-lg mb-2">
              Bachelor’s Degree
            </h3>
            <p className="text-gray-400 text-sm">
              College Name: VSM'S RKIT, Nipani
            </p>
            <p className="text-gray-400 text-sm">
              CGPA: 8.9
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Year of Passing: 2026
            </p>
          </motion.div>

        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="px-6 py-20 bg-black/40">
        <h2 className="text-3xl font-bold mb-12 text-center text-purple-400">Skills</h2>

        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.2, rotate: 3 }}
              className="bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 rounded-xl shadow-lg cursor-pointer"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-purple-400 text-center">Experience</h2>

        <div className="space-y-8">

          {/* Echobrains */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-black/40 p-6 rounded-2xl border border-purple-500/20 shadow-lg"
          >
            <h3 className="text-purple-300 font-semibold text-lg mb-2">
              Java Full Stack Intern — Echobrains
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              Currently undergoing Full Stack Development training focusing on
              both Frontend and Backend technologies. Gaining hands‑on
              experience in building dynamic web applications using Java,
              React, databases, APIs, and real‑time project development
              practices.
            </p>

            <p className="text-gray-500 text-xs mt-2">
              Status: Ongoing Internship
            </p>
          </motion.div>

          {/* Internpe */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-black/40 p-6 rounded-2xl border border-purple-500/20 shadow-lg"
          >
            <h3 className="text-purple-300 font-semibold text-lg mb-2">
              Web Development Intern — Internpe
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              Successfully completed a remote Web Development Internship where
              I built multiple responsive web applications including a
              Calculator, E‑Commerce Website, Connect‑4 Game, and a To‑Do Task
              Management Web App while strengthening frontend development and
              UI design skills.
            </p>

            <p className="text-gray-500 text-xs mt-2">
              Mode: Remote Internship
            </p>
          </motion.div>

        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-6 py-20 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-purple-400 text-center">Projects</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              onClick={() => setSelectedProject(project)}
              whileHover={{ scale: 1.05 }}
              className="cursor-pointer bg-black/40 p-6 rounded-2xl border border-purple-500/20"
            >
              <h3 className="text-xl font-semibold text-purple-300">{project.title}</h3>
              <p className="text-gray-500 text-sm mt-2">Click to view details</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">
          <motion.div initial={{ scale: 0.7 }} animate={{ scale: 1 }} className="bg-gray-900 p-8 rounded-2xl max-w-lg w-full relative">
            <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4">
              <X />
            </button>
            <h3 className="text-2xl font-bold text-purple-400 mb-4">{selectedProject.title}</h3>
            <p className="text-gray-300">{selectedProject.desc}</p>
          </motion.div>
        </div>
      )}

      {/* CERTIFICATES */}
      <section id="certificates" className="px-6 py-20 bg-black/40 text-center">
        <h2 className="text-3xl font-bold mb-12 text-purple-400 flex items-center justify-center gap-2">
          <Award /> Certificates
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certificates.map((cert, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-black/40 p-6 rounded-2xl border border-purple-500/20"
            >
              <p className="text-gray-300 mb-4">{cert.title}</p>

              <button
                onClick={() => setSelectedCert(cert)}
                className="bg-purple-600 px-4 py-2 rounded-lg text-sm"
              >
                View Certificate
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CERTIFICATE MODAL */}
      {selectedCert && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">
          <div className="bg-gray-900 p-6 rounded-2xl text-center relative max-w-2xl w-full">
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4"
            >
              <X />
            </button>

            <h3 className="text-xl text-purple-400 mb-4">
              {selectedCert.title}
            </h3>

            <iframe
              src={selectedCert.pdf}
              title="Certificate"
              className="w-full h-[500px] rounded-xl bg-white"
            />

            <a
              href={selectedCert.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 bg-purple-600 px-4 py-2 rounded-lg"
            >
              Open / Download PDF
            </a>
          </div>
        </div>
      )}

      {/* CONTACT */}
      {/* CONTACT */}
<section id="contact" className="px-6 py-20 text-center bg-black/40">
  <h2 className="text-3xl font-bold mb-8 text-purple-400">
    Contact
  </h2>

  <div className="flex flex-col items-center gap-4 text-gray-300">

    {/* Email */}
    <div className="flex items-center gap-2">
      <Mail size={18} />
      naikshrinu8746@gmail.com
    </div>

    {/* Phone */}
    <div className="flex items-center gap-2">
      <Phone size={18} />
      9535084595
    </div>

    {/* Social Links */}
    <div className="flex justify-center gap-6 mt-4">

      {/* GitHub */}
      <a
        href="https://github.com/stackshirnya"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-purple-400"
      >
        <Github size={28} />
      </a>

      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/shrinivas-naik-56a6b4375?utm_source=share_via&utm_content=profile&utm_medium=member_android"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-purple-400"
      >
        <Linkedin size={28} />
      </a>

    </div>
  </div>
</section>


      <footer className="text-center py-6 text-gray-500 text-sm">
        © 2026 Shrinivas Naik — Portfolio
      </footer>
    </div>
  );
}
