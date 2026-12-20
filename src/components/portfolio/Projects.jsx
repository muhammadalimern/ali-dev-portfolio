import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Workflow } from "lucide-react";
import todo from "@/assets/project-todo.jpg";
import pwd from "@/assets/project-password.jpg";
import amazon from "@/assets/project-amazon.jpg";
import weather from "@/assets/project-weather-app.png";
import spotify from "@/assets/project-spotify-clone.png";
import google from "@/assets/project-google-clone.png";
import signup from "@/assets/project-signup-form.png";
import calculator from "@/assets/project-calculator.png";
import table from "@/assets/project-table-generator.png";
import student from "@/assets/project-student-report-card.png";
import producthub from "@/assets/producthub_crud_portfolio_banner.png";
import bulb from "@/assets/project-bulb-toggle.png";
import veloura from "@/assets/project-Veloura.png";
import Nexora from "@/assets/project-Nexora.png";
import Careora from "@/assets/project-careora.png";
import Emberline from "@/assets/project-emberline.png";

// category: "client" | "fullstack" | "automation" | "basic"
const tabs = [
  { key: "client", label: "Client Projects" },
  { key: "fullstack", label: "Full Stack" },
  { key: "automation", label: "Automations" },
  { key: "basic", label: "Basic Projects" },
];

const projects = [
  // ---------- CLIENT PROJECTS ----------
  {
    category: "client",
    title: "Emberline Restaurant",
    description:
      "A responsive website for Emberline Restaurant, showcasing services, team, and contact information with a modern design.",
    image: Emberline,
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    demo: "https://emberline-restaurant.netlify.app/",
    repo: "https://github.com/muhammadalimern/a-taste-of-magic",
  },
  {
    category: "client",
    title: "Careora Clinic",
    description:
      "A responsive website for Careora Clinic, showcasing services, team, and contact information with a modern design.",
    image: Careora,
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    demo: "https://careora-clinic.netlify.app/",
    repo: "https://github.com/muhammadalimern/careora-clinic",
  },
  {
    category: "client",
    title: "Nexora E-commerce Store",
    description:
      "A responsive website for Nexora, showcasing products, services, and contact information with a modern design.",
    image: Nexora,
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    demo: "https://nexora-webstore.netlify.app/",
    repo: "https://github.com/muhammadalimern/e-commerce-store",
  },
  {
    category: "client",
    title: "Veloura Saloon",
    description:
      "A responsive website for Veloura Saloon, showcasing services, team, and contact information with a modern design.",
    image: veloura,
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    demo: "https://veloura-saloon.netlify.app/",
    repo: "https://github.com/muhammadalimern/veloura-studio",
  },

  // ---------- FULL STACK ----------
  {
    category: "fullstack",
    title: "MERN Stack Todo App",
    description:
      "A full-stack todo app with jwt authentication, CRUD operations, and a polished UI built on the MERN stack.",
    image: todo,
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    demo: "https://mern-todo-app-me.netlify.app/",
    repo: "https://github.com/muhammadalimern/mern-todo-app",
  },
  {
    category: "fullstack",
    title: "ProductHub CRUD App",
    description:
      "A full-stack CRUD application for managing products, built with React, Node.js, Express, and MongoDB.",
    image: producthub,
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    demo: "https://ecommerce-mern123.netlify.app/",
    repo: "https://github.com/muhammadalimern/ecommerce-mern",
  },

  // ---------- AUTOMATIONS (n8n) ----------
  // Jab bana lein: comingSoon hata dein, demo/repo/image daal dein
  {
    category: "automation",
    comingSoon: true,
    title: "WhatsApp Auto-Reply Bot",
    description:
      "An n8n workflow that replies to customer messages automatically and saves every enquiry for follow-up.",
    image: null,
    stack: ["n8n", "WhatsApp API"],
    demo: "",
    repo: "",
  },
  {
    category: "automation",
    comingSoon: true,
    title: "Lead Capture to Google Sheets",
    description:
      "An n8n workflow that sends website form leads to a Google Sheet and notifies the owner instantly.",
    image: null,
    stack: ["n8n", "Google Sheets", "Webhooks"],
    demo: "",
    repo: "",
  },

  // ---------- BASIC DESIGNS ----------
  {
    category: "basic",
    title: "Password Generator",
    description:
      "A secure, customizable password generator with strength meter and one-click copy.",
    image: pwd,
    stack: ["React", "Tailwind CSS"],
    demo: "https://password-generator-ma.netlify.app/",
    repo: "https://github.com/muhammadalimern/password-generator",
  },
  {
    category: "basic",
    title: "Amazon Clone",
    description:
      "E-commerce front-end clone featuring product listings, cart, and a smooth checkout flow.",
    image: amazon,
    stack: ["React", "Tailwind CSS"],
    demo: "https://ali2-amazon.netlify.app/",
    repo: "https://github.com/muhammadalimern/Amazone-clone",
  },
  {
    category: "basic",
    title: "Weather App",
    description:
      "A responsive weather application with real-time data and a clean, modern UI.",
    image: weather,
    stack: ["React", "Tailwind CSS", "OpenWeather API"],
    demo: "https://weather-appbyali.netlify.app/",
    repo: "https://github.com/muhammadalimern/weather-app",
  },
  {
    category: "basic",
    title: "Spotify Clone",
    description:
      "A responsive clone of the popular music streaming platform, featuring a sleek UI and real-time playback.",
    image: spotify,
    stack: ["React", "Tailwind CSS", "Spotify API"],
    demo: "https://ali-spotifyclone.netlify.app/",
    repo: "https://github.com/muhammadalimern/Spotify-Clone",
  },
  {
    category: "basic",
    title: "Google Clone",
    description:
      "A pixel-perfect Google homepage clone built with HTML and CSS.",
    image: google,
    stack: ["HTML", "CSS"],
    demo: "https://ali-google.netlify.app/",
    repo: "https://github.com/muhammadalimern/Google-Clone",
  },
  {
    category: "basic",
    title: "Sign In & Sign Up Form",
    description:
      "A clean and responsive authentication form with password suggestions, built with vanilla HTML, CSS, and JavaScript.",
    image: signup,
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://signinandsignupformbym-a.netlify.app/",
    repo: "https://github.com/muhammadalimern/Sign-in-and-Sign-up-Form",
  },
  {
    category: "basic",
    title: "Calculator",
    description:
      "A fully functional calculator with a beautiful teal and pink gradient UI, built with HTML, CSS, and JavaScript.",
    image: calculator,
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://calculatorbym-a.netlify.app/",
    repo: "https://github.com/muhammadalimern/Calculator",
  },
  {
    category: "basic",
    title: "Project Table Generator",
    description:
      "A simple tool to generate responsive project tables with ease.",
    image: table,
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://table-maths.netlify.app/",
    repo: "https://github.com/muhammadalimern/table.js",
  },
  {
    category: "basic",
    title: "Student Report Card",
    description:
      "A simple yet effective student report card generator with customizable fields.",
    image: student,
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://student-report-card1.netlify.app/",
    repo: "https://github.com/muhammadalimern/student-report-card",
  },
  {
    category: "basic",
    title: "Light Switch Simulator",
    description:
      "A simple interactive simulator for practicing light switch operations.",
    image: bulb,
    stack: ["React", "Tailwind CSS"],
    demo: "https://light-switch-simulator.netlify.app/",
    repo: "https://github.com/muhammadalimern/light-switch-simulator-/tree/main",
  },
];

export default function Projects() {
  const [active, setActive] = useState("client"); // default tab

  const filtered = projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-sm text-primary font-medium tracking-widest uppercase">
            Projects
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold">
            Things I've <span className="text-gradient">built</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A selection of recent work and learning projects.
          </p>
        </div>

        {/* Category tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {tabs.map((tab) => {
            const count = projects.filter((p) => p.category === tab.key).length;
            const isActive = active === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab.key)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-all ${
                  isActive
                    ? "bg-gradient-primary text-primary-foreground border-transparent shadow-elegant"
                    : "border-border bg-card/50 text-muted-foreground hover:text-foreground hover:bg-card"
                }`}
              >
                {tab.label}
                <span className="ml-2 opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        {/* key={active} makes cards re-animate when tab changes */}
        <div key={active} className="grid sm:grid-cols-2 gap-6">
          {filtered.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-gradient-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-elegant transition-all"
            >
              <div className="relative overflow-hidden aspect-[16/10]">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    width={1024}
                    height={640}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full bg-muted flex items-center justify-center text-muted-foreground">
                    <Workflow size={48} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                {p.comingSoon && (
                  <span className="absolute top-3 right-3 text-xs px-3 py-1 rounded-full bg-background/80 border border-border">
                    Coming soon
                  </span>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex gap-3">
                  {p.demo ? (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-muted text-muted-foreground text-sm font-medium cursor-not-allowed">
                      <ExternalLink size={15} /> Coming soon
                    </span>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card/50 hover:bg-card text-sm font-medium transition-colors"
                    >
                      <Github size={15} /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
