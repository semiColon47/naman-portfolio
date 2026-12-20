import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Sun,
  Menu,
  X,
  Code2,
  Database,
  ShieldCheck,
  Layers3,
  ExternalLink,
  Globe2,
  BriefcaseBusiness,
  GraduationCap,
  Terminal,
  Sparkles,
  Check,
} from "lucide-react";
import "./styles.css";

const GITHUB = "https://github.com/semiColon47";
const REPO = "https://github.com/semiColon47/Memora";
const EMAIL = "naman.kashyap.dev@gmail.com";

const skills = [
  {
    title: "Frontend",
    icon: Code2,
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "React Router",
    ],
  },
  {
    title: "Backend",
    icon: Terminal,
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication",
      "Session management",
      "Middleware",
    ],
  },
  {
    title: "Data & security",
    icon: ShieldCheck,
    items: [
      "PostgreSQL",
      "Redis",
      "Argon2id",
      "HMAC-SHA-256",
      "Cookie-based authentication",
    ],
  },
  {
    title: "Tools & platforms",
    icon: Layers3,
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Vite",
      "Neon",
      "Upstash",
      "Vercel",
      "Render",
      "ImageKit",
    ],
  },
];

const technologies = [
  "React",
  "JavaScript",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Redis",
  "React Leaflet",
];

function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("naman-theme");
    if (saved) return saved === "dark";
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("naman-theme", dark ? "dark" : "light");
  }, [dark]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Naman Kashyap home"
        >
          <span className="brand-mark">
            n<span>.</span>
          </span>
          <span className="brand-name">Naman Kashyap</span>
        </a>
        <nav
          className={`nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          {["About", "Work", "Skills", "Journey", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
        </nav>
        <div className="top-actions">
          <button
            className="icon-button theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="top-cta" href="#contact">
            Let's talk <ArrowUpRight size={15} />
          </a>
          <button
            className="icon-button menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> AVAILABLE FOR ENTRY-LEVEL
              OPPORTUNITIES
            </div>
            <h1>
              Building thoughtful
              <br />
              <span>experiences</span> for the web.
            </h1>
            <p className="hero-intro">
              I'm <strong>Naman Kashyap</strong> — an aspiring full-stack web
              developer from Delhi, India. I enjoy turning ideas into useful,
              well-crafted digital experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowRight size={16} />
              </a>
              <a
                className="button button-secondary"
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> GitHub <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={14} /> Delhi, India
              </span>
              <span className="meta-divider" />
              <span>Currently pursuing BCA · 2027</span>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Abstract illustration of a developer workspace"
          >
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-glow" />
            <div className="code-window">
              <div className="window-top">
                <div className="window-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span>naman.dev / profile.jsx</span>
                <span className="window-lock">•••</span>
              </div>
              <div className="code-content">
                <div className="line-no">
                  01
                  <br />
                  02
                  <br />
                  03
                  <br />
                  04
                  <br />
                  05
                  <br />
                  06
                  <br />
                  07
                </div>
                <pre>
                  <span className="code-purple">const</span> developer = {"{"}
                  <br /> name: <span className="code-green">"Naman"</span>,
                  <br /> focus:{" "}
                  <span className="code-green">"Full-stack web"</span>,<br />{" "}
                  learning: <span className="code-green">"Every day"</span>,
                  <br /> building: <span className="code-green">"Memora"</span>,
                  <br /> mindset:{" "}
                  <span className="code-green">"Keep exploring"</span>
                  <br />
                  {"}"};
                </pre>
              </div>
              <div className="window-bottom">
                <span>
                  <span className="tiny-green" /> All systems curious
                </span>
                <span>UTF-8&nbsp; · &nbsp;JSX</span>
              </div>
            </div>
            <div className="floating-chip chip-top">
              <span className="chip-icon">
                <Code2 size={15} />
              </span>
              <span>
                <b>Frontend</b>
                <small>React · UI</small>
              </span>
            </div>
            <div className="floating-chip chip-bottom">
              <span className="chip-icon chip-blue">
                <Database size={15} />
              </span>
              <span>
                <b>Backend</b>
                <small>Node · Data</small>
              </span>
            </div>
            <div className="art-index">
              01 <span>/</span> 05
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} />
          </a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span className="strip-label">A LITTLE ABOUT MY APPROACH</span>
            <p>
              I like understanding how things work — from the interface a person
              sees to the systems that make it function.
            </p>
            <Sparkles className="strip-spark" size={22} />
          </div>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-heading">
            <span className="section-kicker">01 / ABOUT</span>
            <h2>
              Curious by nature.
              <br />
              <span>Builder by practice.</span>
            </h2>
          </div>
          <div className="about-grid">
            <div className="about-lead">
              <p className="large-copy">
                I'm at the beginning of my professional journey in software
                development, building my foundation through structured learning
                and hands-on projects.
              </p>
              <p>
                While pursuing my online BCA at Manipal University Jaipur, I've
                been exploring both frontend and backend development. Building
                Memora has helped me connect the pieces: designing an interface,
                creating APIs, working with databases, and thinking about
                authentication.
              </p>
              <p>
                Before moving toward technology, I gained professional
                experience outside IT at Chaayos. That experience is part of my
                journey, and it continues to shape how I approach
                responsibility, communication, and working with people.
              </p>
            </div>
            <aside className="about-note">
              <div className="note-mark">“</div>
              <p>
                I learn best by building something real, understanding what
                happens behind it, and improving it one step at a time.
              </p>
              <span>MY DEVELOPMENT PHILOSOPHY</span>
            </aside>
          </div>
        </section>

        <section className="project-section" id="work">
          <div className="section-wrap">
            <div className="project-topline">
              <span className="section-kicker">02 / SELECTED WORK</span>
              <span className="project-count">
                FEATURED PROJECT <b>01</b>
              </span>
            </div>
            <div className="project-heading">
              <div>
                <h2>
                  Built with purpose.
                  <br />
                  <span>Made to be useful.</span>
                </h2>
              </div>
              <p>
                One independent full-stack project where I brought together the
                technologies and concepts I've been learning.
              </p>
            </div>
            <article className="featured-project">
              <div className="project-visual">
                <div className="memora-browser">
                  <div className="browser-bar">
                    <div className="browser-dots">
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className="browser-address">memora.app</div>
                    <div className="browser-actions">↗</div>
                  </div>
                  <div className="memora-ui">
                    <aside className="memora-sidebar">
                      <div className="memora-logo">
                        <span>m</span> memora
                      </div>
                      <div className="memora-user">
                        <div className="avatar">N</div>
                        <div>
                          <b>My journal</b>
                          <small>Personal space</small>
                        </div>
                      </div>
                      <div className="memora-menu active">
                        <Globe2 size={13} /> My places
                      </div>
                      <div className="memora-menu">
                        <MapPin size={13} /> Cities
                      </div>
                      <div className="memora-menu">
                        <Sparkles size={13} /> Countries
                      </div>
                      <div className="memora-side-bottom">
                        A JOURNAL OF PLACES
                      </div>
                    </aside>
                    <div className="memora-map">
                      <div className="map-label">
                        Your world, one place at a time.
                      </div>
                      <div className="map-land land-one" />
                      <div className="map-land land-two" />
                      <div className="map-land land-three" />
                      <div className="map-roads road-one" />
                      <div className="map-roads road-two" />
                      <div className="map-pin pin-one">
                        <span />
                      </div>
                      <div className="map-pin pin-two">
                        <span />
                      </div>
                      <div className="map-pin pin-three">
                        <span />
                      </div>
                      <div className="map-card">
                        <span className="map-card-tag">
                          A PLACE TO REMEMBER
                        </span>
                        <b>
                          Somewhere worth
                          <br />
                          coming back to.
                        </b>
                        <small>Personal travel journal</small>
                      </div>
                      <div className="map-attribution">
                        Illustrative project visual
                      </div>
                    </div>
                  </div>
                </div>
                <div className="visual-caption">
                  <span>PROJECT PREVIEW</span>
                  <span>MEMORA / 2026</span>
                </div>
              </div>
              <div className="project-details">
                <div className="project-number">
                  01 — FULL-STACK APPLICATION
                </div>
                <h3>
                  Memora<span className="project-period">.</span>
                </h3>
                <p className="project-description">
                  A personal travel journal that lets people save the places
                  they've visited and explore their memories through an
                  interactive map.
                </p>
                <div className="project-highlights">
                  <div>
                    <Check size={15} />
                    <span>User authentication and email verification</span>
                  </div>
                  <div>
                    <Check size={15} />
                    <span>
                      Interactive map and user-specific travel records
                    </span>
                  </div>
                  <div>
                    <Check size={15} />
                    <span>PostgreSQL data with Redis-backed sessions</span>
                  </div>
                  <div>
                    <Check size={15} />
                    <span>Profile management and image uploads</span>
                  </div>
                </div>
                <div className="tech-list">
                  {technologies.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    className="button button-primary"
                    href={REPO}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View source code <Github size={15} />
                  </a>
                  <a
                    className="text-link"
                    href={REPO}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Explore repository <ArrowUpRight size={15} />
                  </a>
                </div>
                <p className="project-note">
                  The visual above is an illustrative concept, not a screenshot
                  of the live application.
                </p>
              </div>
            </article>
            <div className="architecture">
              <div className="architecture-intro">
                <span className="section-kicker">UNDER THE HOOD</span>
                <h3>
                  How Memora
                  <br />
                  comes together.
                </h3>
                <p>
                  A look at the main parts of the application and how they
                  communicate.
                </p>
              </div>
              <div className="architecture-flow">
                <div className="arch-node">
                  <span className="arch-icon">
                    <Code2 size={18} />
                  </span>
                  <b>React frontend</b>
                  <small>UI & user interactions</small>
                </div>
                <div className="arch-connector">
                  <span>API requests</span>
                  <i />
                </div>
                <div className="arch-node arch-node-main">
                  <span className="arch-icon">
                    <Terminal size={18} />
                  </span>
                  <b>Express backend</b>
                  <small>Routes & session logic</small>
                </div>
                <div className="arch-branches">
                  <div>
                    <i />
                    <span>SQL queries</span>
                  </div>
                  <div>
                    <i />
                    <span>Session storage</span>
                  </div>
                </div>
                <div className="arch-destinations">
                  <div className="arch-node">
                    <span className="arch-icon">
                      <Database size={18} />
                    </span>
                    <b>PostgreSQL</b>
                    <small>Application data</small>
                  </div>
                  <div className="arch-node">
                    <span className="arch-icon">
                      <ShieldCheck size={18} />
                    </span>
                    <b>Redis</b>
                    <small>Session storage</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="skills">
          <div className="section-heading">
            <span className="section-kicker">03 / TOOLKIT</span>
            <h2>
              Tools I use to
              <br />
              <span>turn ideas into code.</span>
            </h2>
          </div>
          <p className="section-description">
            A practical toolkit shaped by building projects, experimenting, and
            learning how the pieces of a web application fit together.
          </p>
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }, index) => (
              <article className="skill-card" key={title}>
                <div className="skill-card-top">
                  <span className="skill-icon">
                    <Icon size={19} />
                  </span>
                  <span className="skill-index">0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <div className="skill-tags">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="skills-footnote">
            <span className="status-dot" /> Skills shown reflect technologies
            I've worked with in projects and ongoing learning.
          </p>
        </section>

        <section className="journey-section" id="journey">
          <div className="section-wrap journey-grid">
            <div className="section-heading journey-heading">
              <span className="section-kicker">04 / THE JOURNEY</span>
              <h2>
                Learning is
                <br />
                <span>part of the work.</span>
              </h2>
              <p className="section-description">
                My path combines formal education, professional experience, and
                independent software projects.
              </p>
            </div>
            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-marker">
                  <GraduationCap size={17} />
                </div>
                <div className="timeline-content">
                  <span className="timeline-label">
                    EDUCATION · IN PROGRESS
                  </span>
                  <h3>Manipal University Jaipur</h3>
                  <p>Online Bachelor of Computer Applications (BCA)</p>
                  <span className="timeline-date">Expected 2027</span>
                </div>
              </article>
              <article className="timeline-item">
                <div className="timeline-marker">
                  <BriefcaseBusiness size={17} />
                </div>
                <div className="timeline-content">
                  <span className="timeline-label">
                    PROFESSIONAL EXPERIENCE
                  </span>
                  <h3>Chaayos</h3>
                  <p>
                    Professional experience outside the IT industry alongside my
                    learning journey.
                  </p>
                  <span className="timeline-date">2024 — 2026</span>
                </div>
              </article>
              <article className="timeline-item">
                <div className="timeline-marker">
                  <Code2 size={17} />
                </div>
                <div className="timeline-content">
                  <span className="timeline-label">INDEPENDENT PROJECT</span>
                  <h3>Memora</h3>
                  <p>
                    Designed and developed a full-stack travel journal to put
                    frontend, backend, database, and authentication concepts
                    into practice.
                  </p>
                  <span className="timeline-date">Personal project</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card">
            <div className="contact-orb orb-a" />
            <div className="contact-orb orb-b" />
            <span className="section-kicker">05 / GET IN TOUCH</span>
            <h2>
              Have something
              <br />
              interesting in mind<span>?</span>
            </h2>
            <p>
              I'm interested in entry-level web development opportunities,
              learning from experienced teams, and building useful products.
            </p>
            <a
              className="button button-light"
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Mail size={16} /> Email me <ArrowUpRight size={15} />
            </a>

            <p className="contact-email">{EMAIL}</p>
            <div className="contact-bottom">
              <span>
                <MapPin size={14} /> Delhi, India
              </span>
              <span>Open to learning & opportunities</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">
            n<span>.</span>
          </span>
          <span className="brand-name">Naman Kashyap</span>
        </a>
        <span className="footer-note">Designed & built with curiosity.</span>
        <div className="footer-right">
          <a href={GITHUB} target="_blank" rel="noreferrer">
            GITHUB <ArrowUpRight size={12} />
          </a>
          <span>© {new Date().getFullYear()} NAMAN KASHYAP</span>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
