import { useEffect, useState, useRef } from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from "react-icons/fa";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaLinux
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiMysql
} from "react-icons/si";

import {
  SiMetasploit,
  SiWireshark,
  SiLinux,
  SiHackthebox,
  SiTryhackme
} from "react-icons/si";

import { FaNetworkWired } from "react-icons/fa";
import { MdSecurity } from "react-icons/md";


function App() {
  const [active, setActive] = useState("home");
  const canvasRef = useRef(null);

  //copy to clipboard
  const [copied, setCopied] = useState("");

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);

    setTimeout(() => {
      setCopied("");
    }, 2000);
  };


  // =============================
  // SCROLL SPY (Optimized)
  // =============================
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const handleScroll = () => {
      let current = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id");
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // =============================
  // MATRIX EFFECT (Responsive + Clean)
  // =============================
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const letters = "01";
    const fontSize = 14;
    let columns;
    let drops;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = canvas.width / fontSize;
      drops = Array(Math.floor(columns)).fill(1);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00ff99";
      ctx.font = fontSize + "px monospace";

      drops.forEach((y, i) => {
        const text = letters[Math.floor(Math.random() * letters.length)];
        const x = i * fontSize;
        ctx.fillText(text, x, y * fontSize);

        if (y * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      });
    };

    const interval = setInterval(draw, 35);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  const navItems = ["home", "about", "skills", "projects", "contact"];

  return (
    <div className="relative min-h-screen bg-black text-green-400 overflow-x-hidden scroll-smooth">

      {/* MATRIX BACKGROUND */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full -z-10 opacity-20"
      />

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 w-full bg-black/70 backdrop-blur-md px-8 py-4 flex justify-between z-50">
        <h1 className="text-xl font-bold text-green-400">&lt;Jaydeep/&gt;</h1>

        <div className="space-x-6 hidden md:block">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={`transition hover:text-white ${active === item
                ? "text-white border-b border-green-400"
                : ""
                }`}
            >
              {item.toUpperCase()}
            </a>
          ))}
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section
        id="home"
        className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-4 md:px-20 pt-20 text-center md:text-left"
      >
        {/* LEFT SIDE TEXT */}
        <div className="flex-1 w-full text-center md:text-left px-4 ">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 py-4">
            Hi, I'm <br></br><span className="text-white block">Jaydeep Kundu</span>
          </h2>

          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              2000,
              "Cybersecurity Enthusiast",
              2000,
              "React & Node.js Builder",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="block text-2xl mt-6 text-green-400"
          />

          {/* BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4">

            {/* CV BUTTON */}
            <a
              href="/Jaydeep_kundu.pdf"
              download
              className="px-6 py-3 border border-green-400 hover:bg-green-400 hover:text-black transition"
            >
              Download CV
            </a>

            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/jaydeep-kundu-aa7589272"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-black transition"
            >
              Linkedin
            </a>

            {/* GITHUB */}
            <a
              href="https://github.com/jaydeepkundu"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-gray-500 text-gray-300 hover:bg-gray-500 hover:text-black transition"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="flex-1 flex justify-center">
          <img
            src="/profile.jpg"
            alt="Jaydeep"
            className="w-64 h-65 rounded-full border-4 border-green-400 object-cover shadow-lg shadow-green-500/20 hover:scale-105 transition duration-500 "
          />
        </div>
      </section>


      {/* ================= ABOUT ================= */}
      <section
        id="about"
        className="py-24 px-8 md:px-20 border-t border-gray-800"
      >
        <motion.h3
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl text-white mb-6"
        >
          About Me
        </motion.h3>

        <p className="text-gray-400 max-w-2xl">
          I’m a Final year Computer Science student passionate about exploring Cybersecurity and ethical hacking. Alongside, I enjoy building interactive web applications using modern technologies like React and Node.js. I love solving security challenges, participating in CTFs, and creating secure and efficient web solutions.
        </p>
      </section>

      {/* ================= SKILLS ================= */}
      <section
        id="skills"
        className="py-24 px-8 md:px-20 border-t border-gray-800"
      >
        <h3 className="text-3xl text-white mb-12 text-center">
          Skills
        </h3>

        <div className="grid md:grid-cols-3 gap-10">

          {/* Frontend */}
          <div className="bg-white/5 border border-green-400 rounded-2xl p-6 
hover:scale-105 hover:shadow-lg hover:shadow-green-500/40 
transition duration-300">
            <h4 className="text-xl text-green-400 mb-6">Frontend</h4>
            <div className="space-y-4 text-gray-300">

              <div className="flex items-center gap-3">
                <FaReact className="text-blue-400 text-2xl" />
                <span>React.js</span>
              </div>

              <div className="flex items-center gap-3">
                <SiJavascript className="text-yellow-400 text-2xl" />
                <span>JavaScript</span>
              </div>

              <div className="flex items-center gap-3">
                <SiTailwindcss className="text-cyan-400 text-2xl" />
                <span>Tailwind CSS</span>
              </div>

              <div className="flex items-center gap-3">
                <FaHtml5 className="text-orange-500 text-2xl" />
                <span>HTML5</span>
              </div>

              <div className="flex items-center gap-3">
                <FaCss3Alt className="text-blue-500 text-2xl" />
                <span>CSS3</span>
              </div>

            </div>
          </div>

          {/* Backend */}
          <div className="bg-white/5 border border-green-400 rounded-2xl p-6 
hover:scale-105 hover:shadow-lg hover:shadow-green-500/40 
transition duration-300">
            <h4 className="text-xl text-green-400 mb-6">Backend</h4>
            <div className="space-y-4 text-gray-300">

              <div className="flex items-center gap-3">
                <FaNodeJs className="text-green-500 text-2xl" />
                <span>Node.js</span>
              </div>

              <div className="flex items-center gap-3">
                <SiExpress className="text-gray-300 text-2xl" />
                <span>Express.js</span>
              </div>

              <div className="flex items-center gap-3">
                <SiMongodb className="text-green-400 text-2xl" />
                <span>MongoDB</span>
              </div>

              <div className="flex items-center gap-3">
                <SiMysql className="text-blue-500 text-2xl" />
                <span>MySQL</span>
              </div>

              <div className="flex items-center gap-3">
                <FaGitAlt className="text-orange-600 text-2xl" />
                <span>Git</span>
              </div>

            </div>
          </div>

          {/* Cybersecurity */}
          <div className="bg-white/5 border border-green-400 rounded-2xl p-6 
hover:scale-105 hover:shadow-lg hover:shadow-green-500/40 
transition duration-300">


            <h4 className="text-xl text-green-400 mb-6">Cybersecurity</h4>
            <div className="space-y-4 text-gray-300">

              <div className="flex items-center gap-3">
                <FaLinux className="text-yellow-300 text-2xl" />
                <span>Linux</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-blue-400 text-2xl">🌐</span>
                <span>Networking Basics</span>
              </div>

              <div className="flex items-center gap-3">
                <SiMetasploit className="text-blue-500 text-2xl" />
                <span>Metasploit</span>
              </div>

              <div className="flex items-center gap-3">
                <MdSecurity className="text-red-500 text-2xl" />
                <span>Meterpreter</span>
              </div>

              <div className="flex items-center gap-3">
                <MdSecurity className="text-purple-400 text-2xl" />
                <span>Nmap</span>
              </div>


              <div className="flex items-center gap-3">
                <SiWireshark className="text-blue-400 text-2xl" />
                <span>Wireshark</span>
              </div>


              <div className="flex items-center gap-3">
                <MdSecurity className="text-green-500 text-2xl" />
                <span>CTF Player</span>
              </div>


            </div>
          </div>

        </div>
      </section>


      {/* ================= PROJECTS ================= */}
      <section
        id="projects"
        className="py-24 px-8 md:px-20 border-t border-gray-800"
      >
        <h3 className="text-3xl text-white mb-10">Projects</h3>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Drowsiness Detection System",
              desc: "Tech Stack: Python, Flask, OpenCV, Dlib, SciPy, Pygame."
          ,
            },
          {
            title: "AI-Powered Secure Hospital Management System",
          desc: "Tech Stack: Python, Flask, Streamlit, SQL, Scikit-learn, Flower, SHA-256, bcrypt, REST API.",
            },
          ].map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="p-6 border border-green-400 rounded-lg hover:shadow-green-500/20 hover:shadow-xl transition"
          >
            <h4 className="text-xl text-white font-bold">
              {project.title}
            </h4>
            <p className="text-gray-400 mt-3">{project.desc}</p>
          </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section
        id="contact"
        className="py-24 px-8 md:px-20 border-t border-gray-800 flex justify-center"
      >
        <div className="w-full max-w-xl bg-white/5 backdrop-blur-md border border-green-400 rounded-2xl p-8 hover:scale-105 hover:shadow-lg hover:shadow-green-500/40 
transition duration-300">

          <h3 className="text-3xl text-white mb-8 text-center">
            Contact Me
          </h3>

          <div className="space-y-6 text-lg">

            {/* Email */}
            <div
              onClick={() => copyToClipboard("jaydeepkundu22@gmail.com", "email")}
              className="flex items-center gap-3 cursor-pointer hover:text-red-400 transition duration-300"
            >
              <FaEnvelope className="text-xl md:text-2xl shrink-0" />
              <span className="break-all text-sm md:text-lg">jaydeepkundu22@gmail.com</span>

              {copied === "email" && (
                <span className="text-sm text-green-400 animate-pulse ml-2">
                  Copied!
                </span>
              )}
            </div>

            {/* Phone */}
            <div
              onClick={() => copyToClipboard("7029884553", "phone")}
              className="flex items-center gap-4 cursor-pointer hover:text-red-400 transition duration-300"
            >
              <FaPhone className="text-2xl" />
              <span>+917029884553</span>

              {copied === "phone" && (
                <span className="text-sm text-green-400 animate-pulse ml-2">
                  Copied!
                </span>
              )}
            </div>

          </div>
        </div>
      </section>


      <footer className="py-10 text-center text-gray-500 border-t border-gray-800">
        © 2026 Jaydeep Kundu
      </footer>
    </div>
  );
}

export default App;
