"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Menu,
  X,
  Sparkles,
  ExternalLink,
  Lightbulb,
} from "lucide-react";

const navLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const skills = [
  { name: "Python", type: "Programming" },
  { name: "Java", type: "Programming" },
  { name: "React", type: "Frontend" },
  { name: "TypeScript", type: "Frontend" },
  { name: "Node.js", type: "Backend" },
  { name: "Firebase", type: "Backend" },
  { name: "Git & GitHub", type: "Tools" },
  { name: "Generative AI", type: "AI / ML" },
];

const faqs = [
  {
    q: "What do you study?",
    a: "I study Artificial Intelligence and Machine Learning at IES College of Technology, Bhopal.",
  },
  {
    q: "What are you building?",
    a: "I am building StudyMate AI, a multilingual learning assistant that helps students understand and practice different subjects.",
  },
  {
    q: "What is your main interest?",
    a: "I am interested in Artificial Intelligence, Machine Learning, software development, and building useful technology.",
  },
];

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="loader fixed inset-0 z-[100] flex items-center justify-center"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="loader-ring">
              <span className="loader-letter">A</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-screen overflow-hidden bg-[#0a0a0a] text-white">
        {/* Navigation */}
        <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/85 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
            <a href="#home" className="text-2xl font-black tracking-tight">
              A<span className="text-amber-400">.</span>
            </a>

            <div className="hidden items-center gap-8 md:flex">
              {navLinks.map(([name, link]) => (
                <a
                  key={name}
                  href={link}
                  className="text-sm text-neutral-400 transition hover:text-amber-400"
                >
                  {name}
                </a>
              ))}
            </div>

            <a
              href="#contact"
              className="hidden rounded-full border border-amber-400/50 px-5 py-2 text-sm text-amber-300 transition hover:bg-amber-400 hover:text-black md:block"
            >
              Let&apos;s Connect <ArrowUpRight className="ml-1 inline" size={15} />
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-amber-300 md:hidden"
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </nav>

          {menuOpen && (
            <div className="border-t border-white/10 bg-[#101010] px-6 py-5 md:hidden">
              {navLinks.map(([name, link]) => (
                <a
                  key={name}
                  href={link}
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-white/5 py-3 text-neutral-300 hover:text-amber-400"
                >
                  {name}
                </a>
              ))}
            </div>
          )}
        </header>

        {/* Hero */}
        <section
          id="home"
          className="relative flex min-h-screen items-center px-5 pb-20 pt-32 md:px-10"
        >
          <div className="pointer-events-none absolute right-[-180px] top-1/4 h-[480px] w-[480px] rounded-full bg-amber-500/10 blur-[130px]" />
          <div className="pointer-events-none absolute bottom-0 left-[-150px] h-[300px] w-[300px] rounded-full bg-orange-500/10 blur-[110px]" />

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-4 py-2 text-sm text-amber-300">
                <Sparkles size={15} />
                Welcome to my digital space
              </div>

              <p className="mb-3 text-lg text-neutral-400">
                Hello, I&apos;m
              </p>

              <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                Aman
                <br />
                <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                  Kumar Jha.
                </span>
              </h1>

              <h2 className="mt-6 text-xl font-semibold text-neutral-200 md:text-2xl">
                AI & ML Student
                <span className="text-amber-400"> / </span>
                Aspiring AI Engineer
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-neutral-400">
                Exploring Artificial Intelligence and building meaningful
                digital experiences through code, curiosity, and continuous
                learning.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-7 py-3.5 font-bold text-black transition hover:scale-105"
                >
                  Explore My Work <ArrowUpRight className="ml-1 inline" size={18} />
                </a>

                <a
                  href="#contact"
                  className="rounded-full border border-white/20 px-7 py-3.5 text-white transition hover:border-amber-400 hover:text-amber-300"
                >
                  Contact Me
                </a>
              </div>

              <div className="mt-10 flex items-center gap-5">
                <a
                  href="https://github.com/amanjha-x07"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-neutral-400 transition hover:text-amber-400"
                >
                  <Github size={22} />
                </a>
                <a
                  href="https://www.linkedin.com/in/aman-kumar-jha07/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-neutral-400 transition hover:text-amber-400"
                >
                  <Linkedin size={22} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center"
            >
              <div className="absolute inset-5 rounded-full border border-amber-400/20" />
              <div className="absolute inset-12 rounded-full border border-amber-400/20" />
              <div className="absolute inset-20 rounded-full border border-dashed border-amber-400/30 animate-spin [animation-duration:25s]" />
              <div className="absolute h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

              <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-amber-400/40 bg-gradient-to-br from-amber-400/15 to-transparent shadow-[0_0_80px_rgba(245,158,11,0.13)] sm:h-64 sm:w-64">
                <span className="bg-gradient-to-b from-amber-200 to-amber-600 bg-clip-text text-9xl font-black text-transparent sm:text-[150px]">
                  A
                </span>
              </div>

              <div className="absolute right-0 top-16 rounded-xl border border-white/10 bg-[#151515] p-3 shadow-xl">
                <BrainCircuit className="text-amber-400" size={25} />
              </div>
              <div className="absolute bottom-16 left-0 rounded-xl border border-white/10 bg-[#151515] p-3 shadow-xl">
                <Code2 className="text-amber-400" size={25} />
              </div>
            </motion.div>
          </div>

          <a
            href="#about"
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-neutral-500 transition hover:text-amber-400"
            aria-label="Scroll to about section"
          >
            <ArrowDown className="animate-bounce" />
          </a>
        </section>

        {/* About */}
        <section id="about" className="px-5 py-28 md:px-10">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
            <div className="flex items-center justify-center">
  <div className="h-[350px] w-[280px] overflow-hidden rounded-3xl border-2 border-amber-400/40 shadow-[0_0_40px_rgba(245,158,11,0.15)]">
    <img
      src="/IMG_20261130_182528.jpg"
      alt="Aman Jha"
      className="h-full w-full object-cover"
    />
  </div>
</div>
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
                Discover My Story
              </p>
              <h2 className="text-4xl font-black md:text-5xl">
                About <span className="text-amber-400">Me.</span>
              </h2>
              <div className="mt-6 h-1 w-20 rounded-full bg-amber-400" />
            </div>

            <div className="space-y-5 leading-8 text-neutral-400">
              <p>
                I&apos;m an Artificial and Machine Learning student
                at IES College of Technology, Bhopal.
              </p>
              <p>
                I enjoy exploring how technology works and how intelligent
                systems can solve real-world problems. My journey is focused
                on learning programming, understanding AI, and creating
                useful projects.
              </p>
              <p>
                I believe in learning by building, improving through
                practice, and staying curious about what&apos;s possible.
              </p>

              <div className="flex items-center gap-4 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5">
                <GraduationCap className="shrink-0 text-amber-400" size={34} />
                <div>
                  <p className="font-semibold text-white">
                    IES College of Technology
                  </p>
                  <p className="text-sm text-neutral-400">
                    Bhopal · Artificial Intelligence & Machine Learning
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Motto */}
        <section className="border-y border-white/5 bg-[#111111] px-5 py-20 text-center">
          <Lightbulb className="mx-auto mb-5 text-amber-400" size={35} />
          <p className="mx-auto max-w-4xl text-2xl font-semibold leading-relaxed md:text-4xl">
            &quot;Turning curiosity into code, and ideas into{" "}
            <span className="text-amber-400">possibilities.</span>&quot;
          </p>
        </section>
        
        {/* Skills */}
        <section id="skills" className="px-5 py-28 md:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
                What I Work With
              </p>
              <h2 className="text-4xl font-black md:text-5xl">
                My <span className="text-amber-400">Skills.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-neutral-400">
                Technologies and tools I have been exploring and learning
                through practice and projects.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="rounded-2xl border border-white/10 bg-[#111111] p-6 transition hover:-translate-y-1 hover:border-amber-400/50"
                >
                  <Code2 className="mb-5 text-amber-400" size={25} />
                  <h3 className="text-lg font-bold">{skill.name}</h3>
                  <p className="mt-2 text-sm text-neutral-500">
                    {skill.type}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="bg-[#111111] px-5 py-28 md:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
                What I&apos;m Building
              </p>
              <h2 className="text-4xl font-black md:text-5xl">
                Featured <span className="text-amber-400">Project.</span>
              </h2>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0a] md:grid md:grid-cols-2">
              <div className="flex min-h-[300px] items-center justify-center bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-transparent p-10">
                <div className="text-center">
                  <BrainCircuit className="mx-auto text-amber-400" size={90} />
                  <p className="mt-5 text-3xl font-black">
                    Study<span className="text-amber-400">Mate</span> AI
                  </p>
                  <p className="mt-2 text-sm text-neutral-400">
                    Learn any subject, in your own language.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-center p-8 md:p-12">
                <p className="text-sm font-bold uppercase tracking-widest text-amber-400">
                  AI-Powered Learning
                </p>
                <h3 className="mt-4 text-3xl font-black">StudyMate AI</h3>
                <p className="mt-5 leading-8 text-neutral-400">
                  A multilingual AI learning assistant designed to explain
                  concepts, solve questions, create smart notes and quizzes,
                  and support adaptive practice.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {["React", "TypeScript", "Node.js", "Gemini AI", "Firebase"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-amber-400/20 bg-amber-400/5 px-3 py-1.5 text-xs text-amber-200"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>

                <a
                  href="https://github.com/amanjha-x07/studymate-ai-project"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-9 inline-flex w-fit items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-bold text-black transition hover:bg-amber-300"
                >
                  View on GitHub <ExternalLink size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Journey */}
        <section className="px-5 py-28 md:px-10">
          <div className="mx-auto max-w-5xl">
            <div className="mb-14 text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
                My Progress
              </p>
              <h2 className="text-4xl font-black md:text-5xl">
                Learning <span className="text-amber-400">Journey.</span>
              </h2>
            </div>

            <div className="relative space-y-8 border-l border-amber-400/30 pl-8">
              <div className="relative">
                <span className="absolute -left-[38px] top-1 h-4 w-4 rounded-full border-4 border-[#0a0a0a] bg-amber-400" />
                <p className="text-sm font-semibold text-amber-400">Education</p>
                <h3 className="mt-2 text-xl font-bold">
                  AI & ML Student
                </h3>
                <p className="mt-2 leading-7 text-neutral-400">
                  Studying Artificial Intelligence and Machine Learning at
                  IES College of Technology, Bhopal.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[38px] top-1 h-4 w-4 rounded-full border-4 border-[#0a0a0a] bg-amber-400" />
                <p className="text-sm font-semibold text-amber-400">Building</p>
                <h3 className="mt-2 text-xl font-bold">StudyMate AI</h3>
                <p className="mt-2 leading-7 text-neutral-400">
                  Exploring full-stack development and AI integration by
                  building a multilingual learning assistant.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[38px] top-1 h-4 w-4 rounded-full border-4 border-[#0a0a0a] bg-amber-400" />
                <p className="text-sm font-semibold text-amber-400">Ongoing</p>
                <h3 className="mt-2 text-xl font-bold">
                  Learning & Improving
                </h3>
                <p className="mt-2 leading-7 text-neutral-400">
                  Strengthening programming, computer science fundamentals,
                  and problem-solving skills.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-[#111111] px-5 py-28 md:px-10">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
                Good To Know
              </p>
              <h2 className="text-4xl font-black">
                Frequently Asked <span className="text-amber-400">Questions.</span>
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-6"
                >
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === index ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-4 text-left font-semibold"
                  >
                    {faq.q}
                    <span className="text-2xl text-amber-400">
                      {openFaq === index ? "−" : "+"}
                    </span>
                  </button>

                  {openFaq === index && (
                    <p className="mt-4 leading-7 text-neutral-400">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-5 py-28 text-center md:px-10">
          <div className="mx-auto max-w-3xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
              Get In Touch
            </p>
            <h2 className="text-4xl font-black md:text-6xl">
              Let&apos;s Build Something{" "}
              <span className="text-amber-400">Meaningful.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl leading-8 text-neutral-400">
              Interested in technology, AI, or meaningful projects?
              Feel free to connect with me.
            </p>

            <a
              href="https://www.linkedin.com/in/aman-kumar-jha07/"
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-8 py-4 font-bold text-black transition hover:scale-105"
            >
              Let&apos;s Connect <ArrowUpRight size={19} />
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 px-5 py-8 md:px-10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row">
            <a href="#home" className="text-2xl font-black">
              A<span className="text-amber-400">.</span>
            </a>
            <p className="text-sm text-neutral-500">
              © {new Date().getFullYear()} Aman Kumar Jha. All rights reserved.
            </p>
            <div className="flex gap-5">
              <a
                href="https://github.com/amanjha-x07"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-neutral-400 hover:text-amber-400"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/aman-kumar-jha07/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-neutral-400 hover:text-amber-400"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

        
