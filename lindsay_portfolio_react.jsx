// TOP-TIER REACT PORTFOLIO (Multi-file, polished UI with Tailwind + Framer Motion)
// Install: npm i framer-motion
// Ensure Tailwind is configured

// ================= App.jsx =================
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-gray-50 text-gray-900">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}

// ================= Navbar.jsx =================
export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="font-semibold text-lg">Lindsay Gullon</h1>
        <div className="space-x-6 text-sm">
          <a href="#about" className="hover:text-indigo-600">About</a>
          <a href="#projects" className="hover:text-indigo-600">Projects</a>
          <a href="#experience" className="hover:text-indigo-600">Experience</a>
          <a href="#contact" className="hover:text-indigo-600">Contact</a>
        </div>
      </div>
    </nav>
  );
}

// ================= Hero.jsx =================
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
        <h2 className="text-4xl font-bold leading-tight">
          Building AI + Software That Solves Real Problems
        </h2>
        <p className="mt-4 text-gray-600">
          UC San Diego CS student (4.0 GPA) specializing in computer vision, full-stack apps, and rapid prototyping.
        </p>
        <div className="mt-6 flex gap-4">
          <a href="#projects" className="bg-indigo-600 text-white px-5 py-2 rounded-xl shadow hover:scale-105 transition">Projects</a>
          <a href="#contact" className="border px-5 py-2 rounded-xl hover:bg-gray-100">Contact</a>
        </div>
      </motion.div>

      <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}}>
        <div className="rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-500 p-10 text-white shadow-xl">
          <p className="text-lg font-semibold">Computer Vision • Full Stack • Unity</p>
        </div>
      </motion.div>
    </section>
  );
}

// ================= About.jsx =================
export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-12">
      <h3 className="text-2xl font-semibold mb-4">About Me</h3>
      <p className="text-gray-600 max-w-3xl">
        I work on AI-driven computer vision systems and build full-stack applications. At ESB.AI, I analyze datasets, compute mAP, and improve model evaluation pipelines.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="p-5 bg-white rounded-2xl shadow">
          <h4 className="font-semibold">Languages</h4>
          <p className="text-sm mt-2">Python, Java, C++, C#, JavaScript</p>
        </div>
        <div className="p-5 bg-white rounded-2xl shadow">
          <h4 className="font-semibold">Tools</h4>
          <p className="text-sm mt-2">React, Node, Git, Linux, Unity</p>
        </div>
        <div className="p-5 bg-white rounded-2xl shadow">
          <h4 className="font-semibold">Focus</h4>
          <p className="text-sm mt-2">AI, Computer Vision, Full Stack</p>
        </div>
      </div>
    </section>
  );
}

// ================= Projects.jsx =================
import { motion } from "framer-motion";

const projects = [
  {
    title: "AvoVision AI",
    desc: "Computer vision system for avocado tree phenotyping using mAP evaluation.",
  },
  {
    title: "Unity Game",
    desc: "2D pixel game built in 2-week sprint using C# and Unity.",
  },
  {
    title: "Python Projects",
    desc: "Automation scripts, APIs, and data tools from 100 Days of Code.",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-12">
      <h3 className="text-2xl font-semibold mb-6">Projects</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{scale:1.05}}
            className="bg-white p-6 rounded-2xl shadow cursor-pointer"
          >
            <h4 className="font-semibold">{p.title}</h4>
            <p className="text-sm text-gray-600 mt-2">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ================= Experience.jsx =================
export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-12">
      <h3 className="text-2xl font-semibold mb-4">Experience</h3>
      <div className="bg-white p-6 rounded-2xl shadow">
        <p className="font-medium">ESB.AI Lab — AvoVision</p>
        <ul className="list-disc ml-5 mt-2 text-sm text-gray-600">
          <li>Built evaluation metrics (mAP, confusion matrix)</li>
          <li>Processed large image datasets</li>
        </ul>
      </div>
    </section>
  );
}

// ================= Contact.jsx =================
export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-12">
      <h3 className="text-2xl font-semibold">Contact</h3>
      <p className="mt-3 text-gray-600">lindsaygullon@gmail.com</p>
      <div className="mt-4 flex gap-4">
        <a className="px-4 py-2 border rounded-lg">GitHub link Goes Here</a>
        <a className="px-4 py-2 border rounded-lg">linkedin.com/in/lindsay-gullon-04591b322</a>
      </div>
    </section>
  );
}

// ================= Footer.jsx =================
export default function Footer() {
  return (
    <footer className="text-center text-sm text-gray-500 py-6 border-t">
      © 2026 Lindsay Gullon
    </footer>
  );
}

// ================= index.css =================
@tailwind base;
@tailwind components;
@tailwind utilities;
