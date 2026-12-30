"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, BrainCircuit, Code2, Github, Linkedin,
  Menu, X, Sparkles, Cpu, Layers3, Lightbulb, Workflow, ShieldCheck, CircleHelp,
  Terminal, GraduationCap, Rocket, Blocks, MessageCircle,
  BookOpen, GitBranch, ExternalLink
} from "lucide-react";

const nav = [
  ["Home", "#home"], ["Portfolio", "https://amanjha-x07.github.io/aman-portfolio/"], ["Skills", "#skills"], ["Services", "#services"],
  ["Timeline", "#timeline"], ["FAQ", "#faq"], ["Contact", "#contact"]
];

const skills = [
  { name: "Python", group: "Programming", icon: Terminal },
  { name: "Java", group: "Programming", icon: Code2 },
  { name: "React", group: "Frontend", icon: Layers3 },
  { name: "Next.js", group: "Frontend", icon: Blocks },
  { name: "Tailwind CSS", group: "Frontend", icon: Layers3 },
  { name: "TypeScript", group: "Frontend", icon: Code2 },
  { name: "Node.js", group: "Backend", icon: Workflow },
  { name: "Firebase", group: "Backend", icon: ShieldCheck },
  { name: "Supabase & PostgreSQL", group: "Data & Backend", icon: Blocks },
  { name: "Vercel", group: "Deployment", icon: Rocket },
  { name: "Git & GitHub", group: "Tools", icon: Github },
  { name: "Google Gemini API", group: "AI / ML", icon: BrainCircuit }
];

const services = [
  { title: "Web Development", icon: Code2, text: "Exploring responsive web experiences with modern frontend tools and clean, maintainable code." },
  { title: "UI / UX Exploration", icon: Layers3, text: "Turning ideas into clear interfaces with thoughtful layouts, accessible interactions and attention to detail." },
  { title: "AI & API Integration", icon: BrainCircuit, text: "Building practical AI-powered features and learning how frontend apps connect with backend services." }
];

const journey = [
  { n: "1", title: "Started with the fundamentals", tag: "FOUNDATION", text: "Building a foundation in programming, logic and problem-solving through regular practice." },
  { n: "2", title: "Exploring frontend development", tag: "WEB DEVELOPMENT", text: "Learning how interfaces work with React, TypeScript and the tools used to build for the web." },
  { n: "3", title: "Building with backend & data", tag: "BACKEND & DATA", text: "Applying backend, authentication, and database concepts with Node.js, Supabase, PostgreSQL, and Firebase." },
  { n: "4", title: "Building WorldBrief", tag: "CURRENT PROJECT", text: "Developing a personalized global news platform using Next.js, React, TypeScript, Supabase, and AI integrations while continuing to grow towards AI engineering." }
];

const faqs = [
  { q: "What technologies are you learning?", a: "My current toolkit includes Python, Java, React, Next.js, TypeScript, Tailwind CSS, Node.js, Supabase, Firebase, PostgreSQL, GitHub, Vercel, and the Google Gemini API. I continue to strengthen my fundamentals." },
  { q: "Are you available for remote work?", a: "I am currently focused on my studies and building projects. For learning opportunities or collaboration, the best way to reach me is through LinkedIn." },
  { q: "How long does a project take?", a: "It depends on the scope and features. I prefer to understand the requirements first, then plan realistic milestones rather than promise a fixed timeline too early." },
  { q: "Do you provide support after launch?", a: "For projects I build, I aim to test carefully and improve them based on feedback. The exact support depends on the project and our agreed scope." }
];

function Typewriter() {
  const words = ["AI & ML Student", "Aspiring AI Engineer", "AI Enthusiast", "Learning Python & Java"];
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const delay = deleting ? 60 : text === word ? 2500 : 120;
    const timer = window.setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text.length === 0) {
        setDeleting(false);
        setWordIndex((v) => (v + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [text, deleting, wordIndex]);

  return <span className="typewriter-text">{text}<i className="type-caret" /></span>;
}

function MottoTypewriter() {
  const words = ["curiosity", "purpose", "consistency", "creativity"];
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const delay = deleting ? 75 : text === word ? 2000 : 150;
    const timer = window.setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text.length === 0) {
        setDeleting(false);
        setWordIndex((v) => (v + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [text, deleting, wordIndex]);

  return <>{text}<i className="motto-caret" /></>;
}
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 520);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button className="back-to-top" type="button" aria-label="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }} transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <ArrowUpRight size={19} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function SectionHeading({ eyebrow, title, accent, description }: {
  eyebrow: string; title: string; accent: string; description: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><i />{eyebrow}</p>
      <h2>{title} <span>{accent}</span></h2>
      <p className="section-description">{description}</p>
    </div>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div className="loading-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <motion.div className="loader-orbit" animate={{ rotate: 360, scale: [1, 1.12, 1] }} transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}>
              <span>A</span>
            </motion.div>
            <p>AMAN <b>JHA</b></p>
            <small className="loader-caption">Loading...</small>
            <div className="loader-dots"><i /><i /><i /></div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="site-shell">
        <ScrollProgress />
        <BackToTop />
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <div className="ambient ambient-three" />
        <div className="grid-overlay" />

        <header className={"site-header " + (scrolled ? "header-scrolled" : "")}>
          <a className="brand" href="#home"><span className="brand-mark">A</span><span>AMAN<span className="brand-accent">.</span></span></a>
          <nav className="desktop-nav">
            {nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
          </nav>
          <a className="header-cta" href="#contact">Let&apos;s connect <ArrowUpRight size={15} /></a>
          <button className="mobile-menu-button" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </header>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={15} /></a>)}
            </motion.nav>
          )}
        </AnimatePresence>

        <main>
          <section className="hero section-wrap" id="home">
            <div className="hero-copy">
              <motion.div className="availability-pill" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 }}>
                <i className="status-dot" /> OPEN TO WORK
              </motion.div>
              <motion.p className="hero-greeting" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.02 }}>Hey, I&apos;m</motion.p>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
                Aman Kumar Jha<span className="hero-period">.</span>
              </motion.h1>
              <motion.div className="hero-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25 }}>
                <span className="role-prefix">AI &amp; ML •</span><Typewriter />
              </motion.div>
              <motion.div className="hero-description hero-bio-lines" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35 }}>
                <p>Studying Artificial Intelligence and Machine Learning at IES College of Technology, Bhopal.</p>
                <p>Exploring Python, Java, modern web technologies, and practical AI integration through hands-on projects.</p>
                <p>Currently building WorldBrief, a personalized global news platform, while strengthening programming and problem-solving fundamentals.</p>
              </motion.div>
              <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.48 }}>
                <a className="button-primary" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
                <a className="button-ghost" href="https://amanjha-x07.github.io/aman-portfolio/" target="_blank" rel="noreferrer">View Work <ArrowUpRight size={16} /></a>
              </motion.div>
              <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
                <span>FIND ME ON</span>
                <a href="https://github.com/amanjha-x07" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
                <a href="https://www.linkedin.com/in/aman-kumar-jha07/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
                <a href="https://devpost.com/amanj8547" target="_blank" rel="noreferrer" aria-label="Devpost"><ExternalLink size={19} /></a>
                <a href="https://www.kaggle.com/amanjhax007" target="_blank" rel="noreferrer" aria-label="Kaggle"><BrainCircuit size={19} /></a>
              </motion.div>
            </div>

            <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 1.15 }}>
              <div className="profile-glow" />
              <div className="profile-ring profile-ring-one" />
              <div className="profile-ring profile-ring-two" />
              <div className="profile-ring profile-ring-three" />
              <div className="hero-portrait">
                <img src="https://raw.githubusercontent.com/amanjha-x07/about-me/main/public/IMG_20261130_182528.jpg" alt="Aman Kumar Jha" />
              </div>
              <div className="profile-chip"><i className="status-dot" /> OPEN TO WORK</div>
              <div className="profile-float profile-float-top"><BrainCircuit size={16} /> AI &amp; ML</div>
              <div className="profile-float profile-float-bottom"><Code2 size={16} /> BUILDING WITH CODE</div>
            </motion.div>
            <a className="scroll-cue" href="#motto"><i /> SCROLL TO EXPLORE</a>
          </section>

          <section className="motto-band" id="motto">
            <div className="section-wrap motto-inner">
              <span className="motto-tag">MY MOTTO</span>
              <p className="motto-animated-line">Build with <span><MottoTypewriter /></span></p>
              <small>LEARN • BUILD • IMPROVE — {new Date().getFullYear()}</small>
            </div>
          </section>

          <section className="stats-section section-wrap" aria-label="At a glance">
            <div className="stat-card"><span className="stat-icon"><Rocket size={19} /></span><strong>2026</strong><small>Learning & building</small></div>
            <div className="stat-card"><span className="stat-icon"><BrainCircuit size={19} /></span><strong>AI + ML</strong><small>Study focus</small></div>
            <div className="stat-card"><span className="stat-icon"><Blocks size={19} /></span><strong>12</strong><small>Tools &amp; technologies explored</small></div>
            <div className="stat-card"><span className="stat-icon"><BookOpen size={19} /></span><strong>Always</strong><small>Learning mindset</small></div>
          </section>

          <section className="skills-section section-wrap" id="skills">
            <SectionHeading eyebrow="MY TOOLKIT" title="Skills &" accent="Expertise" description="A growing toolkit built through study, experimentation and hands-on projects. No inflated ratings — just an honest learning journey." />
            <div className="skills-grid">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <motion.article className="skill-card" key={skill.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }}>
                    <div className="skill-icon skill-ring"><Icon size={21} /></div>
                    <div><h3>{skill.name}</h3><p>{skill.group}</p></div>
                    <ArrowUpRight className="skill-arrow" size={17} />
                  </motion.article>
                );
              })}
            </div>
            <p className="skills-footnote"><Sparkles size={14} /> Skills are a work in progress — always learning, always improving.</p>
          </section>

          <section className="services-section" id="services">
            <div className="section-wrap">
              <SectionHeading eyebrow="WHAT I ENJOY BUILDING" title="My" accent="Services" description="Areas I am actively exploring and developing through coursework and personal projects." />
              <div className="services-grid">
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <motion.article className="service-card" key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                      <div className="service-icon"><Icon size={24} /></div>
                      <span className="service-number">0{index + 1} / EXPLORE</span>
                      <h3>{service.title}</h3>
                      <p>{service.text}</p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="timeline-section section-wrap" id="timeline">
            <SectionHeading eyebrow="THE ROAD SO FAR" title="Learning" accent="Journey" description="A realistic view of what I am learning now and the direction I am working towards." />
            <div className="timeline">
              {journey.map((item, index) => (
                <motion.div className="timeline-item" key={item.n} initial={{ opacity: 0, x: index % 2 === 0 ? -18 : 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <div className="timeline-marker">{item.n}</div>
                  <div className="timeline-card"><small>{item.tag}</small><h3>{item.title}</h3><p>{item.text}</p></div>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="faq-section section-wrap" id="faq">
            <SectionHeading eyebrow="GOOD QUESTIONS" title="FAQ" accent="" description="A few quick answers about my interests, learning and collaboration." />
            <div className="faq-list">
              {faqs.map((faq) => (
                <div className="faq-item" key={faq.q}>
                  <div className="faq-question">
                    <span><CircleHelp size={14} />{faq.q}</span>
                  </div>
                  <div className="faq-answer"><p>{faq.a}</p></div>
                </div>
              ))}
            </div>
          </section>

          <section className="contact-section section-wrap" id="contact">
            <div className="contact-panel contact-panel-form">
              <div className="contact-orb" />
              <div className="contact-copy">
                <p className="eyebrow"><i /> GET IN TOUCH</p>
                <h2>Get in <span>Touch</span></h2>
                <p className="contact-subtitle">Let&apos;s work together</p>
              </div>
              <form className="contact-form" action="https://formspree.io/f/mljnelzr" method="POST">
                <label htmlFor="contact-name">Your Name</label>
                <input id="contact-name" name="name" type="text" placeholder="Your Name" autoComplete="name" required />
                <label htmlFor="contact-phone">Phone Number</label>
                <input id="contact-phone" name="phone" type="tel" placeholder="Phone Number" autoComplete="tel" required />
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" placeholder="Message" rows={5} required />
                <button className="button-primary contact-submit" type="submit">Send Message <ArrowUpRight size={17} /></button>
              </form>
            </div>
          </section>
        </main>

        <footer className="site-footer section-wrap">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">A</span><span>AMAN<span className="brand-accent">.</span></span></a>
          <p>Build with curiosity. Create with purpose.</p>
          <div className="footer-right">
            <a href="https://github.com/amanjha-x07" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
            <a href="https://www.linkedin.com/in/aman-kumar-jha07/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
            <a href="https://devpost.com/amanj8547" target="_blank" rel="noreferrer" aria-label="Devpost"><ExternalLink size={17} /></a>
            <a href="https://www.kaggle.com/amanjhax007" target="_blank" rel="noreferrer" aria-label="Kaggle"><BrainCircuit size={17} /></a>
            <span>© {new Date().getFullYear()} Aman Jha</span>
          </div>
        </footer>
      </div>
    </>
  );
}
