"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, BrainCircuit, Code2, Github, Linkedin,
  Menu, X, Sparkles, Cpu, Layers3, Lightbulb, Workflow, ShieldCheck,
  Terminal, ChevronDown, GraduationCap, Rocket, Blocks, MessageCircle,
  BookOpen, GitBranch, ExternalLink
} from "lucide-react";

const nav = [
  ["Home", "#home"], ["Skills", "#skills"], ["Services", "#services"],
  ["Timeline", "#timeline"], ["FAQ", "#faq"], ["Contact", "#contact"]
];

const skills = [
  { name: "Python", group: "Programming", icon: Terminal },
  { name: "Java", group: "Programming", icon: Code2 },
  { name: "React", group: "Frontend", icon: Layers3 },
  { name: "TypeScript", group: "Frontend", icon: Code2 },
  { name: "Node.js", group: "Backend", icon: Workflow },
  { name: "Firebase", group: "Backend", icon: ShieldCheck },
  { name: "Git & GitHub", group: "Tools", icon: Github },
  { name: "Generative AI", group: "AI / ML", icon: BrainCircuit }
];

const services = [
  { title: "Web Development", icon: Code2, text: "Exploring responsive web experiences with modern frontend tools and clean, maintainable code." },
  { title: "UI / UX Exploration", icon: Layers3, text: "Turning ideas into clear interfaces with thoughtful layouts, accessible interactions and attention to detail." },
  { title: "AI & API Integration", icon: BrainCircuit, text: "Building practical AI-powered features and learning how frontend apps connect with backend services." }
];

const journey = [
  { n: "01", title: "Started with the fundamentals", tag: "FOUNDATION", text: "Building a base in programming, logic and problem-solving through consistent practice." },
  { n: "02", title: "Exploring frontend development", tag: "WEB DEVELOPMENT", text: "Learning how interfaces work with React, TypeScript and the tools used to build for the web." },
  { n: "03", title: "Learning backend & databases", tag: "BACKEND", text: "Exploring Node.js, Firebase and how applications manage data and communicate with services." },
  { n: "04", title: "Growing towards AI engineering", tag: "LONG-TERM DIRECTION", text: "Studying AI and Machine Learning while building projects that connect software with useful AI features." }
];

const faqs = [
  { q: "What technologies are you learning?", a: "I am building my toolkit around Python, Java, React, TypeScript, Node.js, Firebase, Git and Generative AI. I am still learning and improving my fundamentals." },
  { q: "Are you available for remote work?", a: "I am currently focused on my studies and building projects. For learning opportunities or collaboration, the best way to reach me is through LinkedIn." },
  { q: "How long does a project take?", a: "It depends on the scope and features. I prefer to understand the requirements first, then plan realistic milestones rather than promise a fixed timeline too early." },
  { q: "Do you provide support after launch?", a: "For projects I build, I aim to test carefully and improve them based on feedback. The exact support depends on the project and our agreed scope." }
];

function Typewriter() {
  const words = ["AI & ML Student", "Aspiring AI Engineer", "Building StudyMate AI"];
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const delay = deleting ? 38 : text === word ? 1350 : 85;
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
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div className="loading-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <motion.div className="loader-orbit" animate={{ rotate: 360 }} transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}>
              <span>A</span>
            </motion.div>
            <p>AMAN <b>JHA</b></p>
            <div className="loader-line"><i /></div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="site-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <div className="grid-overlay" />

        <header className="site-header">
          <a className="brand" href="#home"><span className="brand-mark">A</span><span>AMAN<span className="brand-accent">.</span></span></a>
          <nav className="desktop-nav">
            {nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
          </nav>
          <a className="header-cta" href="#contact">Let&apos;s connect <ArrowUpRight size={15} /></a>
          <button className="mobile-menu-button" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation">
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
                <i className="status-dot" /> OPEN TO LEARNING & COLLABORATION
              </motion.div>
              <motion.p className="hero-greeting" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.02 }}>Hey, I&apos;m</motion.p>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
                Aman Kumar<br /><span>Jha<span className="hero-period">.</span></span>
              </motion.h1>
              <motion.div className="hero-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25 }}>
                <span>I&apos;m an</span><Typewriter />
              </motion.div>
              <motion.p className="hero-description" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35 }}>
                I enjoy turning ideas into useful digital experiences. I&apos;m learning to build clean, responsive applications, exploring AI integration, and solving real problems through technology.
              </motion.p>
              <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.48 }}>
                <a className="button-primary" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
                <a className="button-ghost" href="#projects">View work <ArrowDown size={16} /></a>
              </motion.div>
              <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
                <span>FIND ME ON</span>
                <a href="https://github.com/amanjha-x07" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
                <a href="https://www.linkedin.com/in/aman-kumar-jha07/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
              </motion.div>
            </div>

            <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 1.15 }}>
              <div className="profile-glow" />
              <div className="profile-ring profile-ring-one" />
              <div className="profile-ring profile-ring-two" />
              <div className="hero-portrait">
                <img src="/IMG_20261130_182528.jpg" alt="Aman Kumar Jha" />
              </div>
              <div className="profile-chip"><i className="status-dot" /> OPEN TO LEARN</div>
              <div className="profile-float profile-float-top"><BrainCircuit size={16} /> AI &amp; ML</div>
              <div className="profile-float profile-float-bottom"><Code2 size={16} /> BUILDING WITH CODE</div>
            </motion.div>
            <a className="scroll-cue" href="#motto"><i /> SCROLL TO EXPLORE</a>
          </section>

          <section className="motto-band" id="motto">
            <div className="section-wrap motto-inner">
              <span className="motto-tag">MY MOTTO</span>
              <p>Build with curiosity.<br /><span>Create with purpose.</span></p>
              <small>LEARN • BUILD • IMPROVE — {new Date().getFullYear()}</small>
            </div>
          </section>

          <section className="stats-section section-wrap" aria-label="At a glance">
            <div className="stat-card"><span className="stat-icon"><Rocket size={19} /></span><strong>01</strong><small>Featured project</small></div>
            <div className="stat-card"><span className="stat-icon"><BrainCircuit size={19} /></span><strong>AI + ML</strong><small>Study focus</small></div>
            <div className="stat-card"><span className="stat-icon"><Blocks size={19} /></span><strong>08</strong><small>Tools &amp; technologies explored</small></div>
            <div className="stat-card"><span className="stat-icon"><BookOpen size={19} /></span><strong>Always</strong><small>Learning mindset</small></div>
          </section>

          <section className="skills-section section-wrap" id="skills">
            <SectionHeading eyebrow="MY TOOLKIT" title="Skills &" accent="expertise." description="A growing toolkit built through study, experimentation and hands-on projects. No inflated ratings — just an honest learning journey." />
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
              <SectionHeading eyebrow="WHAT I ENJOY BUILDING" title="Services &" accent="focus." description="Areas I am actively exploring and developing through coursework and personal projects." />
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

          <section className="projects-section section-wrap" id="projects">
            <SectionHeading eyebrow="FEATURED BUILD" title="Ideas made" accent="real." description="A project built around a simple belief: learning should feel more accessible." />
            <motion.article className="project-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}>
              <div className="project-visual">
                <div className="project-window">
                  <div className="window-bar"><i /><i /><i /><small>STUDYMATE AI</small></div>
                  <div className="mock-content">
                    <div className="mock-side"><i /><i /><i /><i /></div>
                    <div className="mock-main"><b>Hello, learner<span>.</span></b><small>What would you like to understand today?</small><div className="mock-prompt">Ask anything or upload a question... <ArrowUpRight size={15} /></div><div className="mock-tools"><i>Explain</i><i>Solve</i><i>Smart Notes</i><i>Quiz</i></div></div>
                  </div>
                </div>
                <div className="project-orbit project-orbit-one" /><div className="project-orbit project-orbit-two" />
              </div>
              <div className="project-info">
                <p className="project-kicker"><i className="status-dot" /> FEATURED PROJECT</p>
                <h3>StudyMate <span>AI.</span></h3>
                <p className="project-description">A multilingual AI-powered learning assistant designed to help students understand concepts, solve questions, create smart notes, take quizzes and practice adaptively.</p>
                <div className="project-tags"><span>React</span><span>TypeScript</span><span>Gemini AI</span><span>Firebase</span><span>Node.js</span></div>
                <a className="button-primary project-button" href="https://github.com/amanjha-x07/studymate-ai-project" target="_blank" rel="noreferrer">View project <ExternalLink size={16} /></a>
              </div>
            </motion.article>
          </section>

          <section className="timeline-section section-wrap" id="timeline">
            <SectionHeading eyebrow="THE ROAD SO FAR" title="Learning" accent="timeline." description="A realistic view of what I am learning now and the direction I am working towards." />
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
            <SectionHeading eyebrow="GOOD QUESTIONS" title="Frequently" accent="asked." description="A few quick answers about my interests, learning and collaboration." />
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div className={"faq-item " + (activeFaq === index ? "faq-active" : "")} key={faq.q}>
                  <button className="faq-question" onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}>
                    <span><small>0{index + 1}</small>{faq.q}</span><ChevronDown size={19} />
                  </button>
                  <AnimatePresence initial={false}>
                    {activeFaq === index && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}><p>{faq.a}</p></motion.div>}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          <section className="contact-section section-wrap" id="contact">
            <div className="contact-panel">
              <div className="contact-orb" />
              <div className="contact-copy">
                <p className="eyebrow"><i /> GET IN TOUCH</p>
                <h2>Have an idea?<br /><span>Let&apos;s connect.</span></h2>
                <p>I&apos;m open to thoughtful conversations, learning opportunities and collaborations. Reach out through either of the links.</p>
              </div>
              <div className="contact-actions">
                <a className="button-primary" href="https://www.linkedin.com/in/aman-kumar-jha07/" target="_blank" rel="noreferrer"><Linkedin size={17} /> Message on LinkedIn <ArrowUpRight size={16} /></a>
                <a className="button-ghost" href="https://github.com/amanjha-x07" target="_blank" rel="noreferrer"><Github size={17} /> Find me on GitHub <ArrowUpRight size={16} /></a>
              </div>
            </div>
          </section>
        </main>

        <footer className="site-footer section-wrap">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">A</span><span>AMAN<span className="brand-accent">.</span></span></a>
          <p>Build with curiosity. Create with purpose.</p>
          <div className="footer-right">
            <a href="https://github.com/amanjha-x07" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
            <a href="https://www.linkedin.com/in/aman-kumar-jha07/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
            <span>© {new Date().getFullYear()} Aman Jha</span>
          </div>
        </footer>
      </div>
    </>
  );
}
