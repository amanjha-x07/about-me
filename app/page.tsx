"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BrainCircuit, Code2, Github, GraduationCap, Linkedin, Menu, X, Sparkles, Cpu, Layers3, Lightbulb, Workflow, ShieldCheck, Terminal, ChevronDown, ExternalLink } from "lucide-react";

const nav = [["Home","#home"],["About","#about"],["Skills","#skills"],["Projects","#projects"],["Journey","#journey"],["FAQ","#faq"],["Contact","#contact"]];
const skills = [
  {name:"Python",group:"Programming",icon:Terminal},{name:"Java",group:"Programming",icon:Code2},
  {name:"React",group:"Frontend",icon:Layers3},{name:"TypeScript",group:"Frontend",icon:Code2},
  {name:"Node.js",group:"Backend",icon:Workflow},{name:"Firebase",group:"Backend",icon:ShieldCheck},
  {name:"Git & GitHub",group:"Tools",icon:Github},{name:"Generative AI",group:"AI / ML",icon:BrainCircuit}
];
const journey = [
  {n:"01",tag:"LEARNING",title:"Building the foundations",desc:"Learning programming fundamentals and strengthening problem-solving step by step."},
  {n:"02",tag:"EDUCATION",title:"Exploring AI & Machine Learning",desc:"Studying AI and ML at IES College of Technology, Bhopal, while building technical skills."},
  {n:"03",tag:"PROJECT",title:"Creating StudyMate AI",desc:"Turning an idea into a multilingual learning assistant with explanations, notes, quizzes and practice."}
];
const faqs = [
  {q:"What are you currently studying?",a:"I am studying Artificial Intelligence and Machine Learning at IES College of Technology, Bhopal."},
  {q:"What are you building right now?",a:"StudyMate AI — a multilingual learning assistant designed to help students understand concepts, solve questions, create notes and practice."},
  {q:"Which areas interest you the most?",a:"Artificial Intelligence, Machine Learning, software development and building useful tools that solve real problems."},
  {q:"How can I connect with you?",a:"You can explore my work on GitHub or connect with me through LinkedIn using the links on this page."}
];

function Typewriter() {
  const words = ["AI & ML Student","Aspiring AI Engineer","Building StudyMate AI"];
  const [wordIndex,setWordIndex] = useState(0);
  const [text,setText] = useState("");
  const [deleting,setDeleting] = useState(false);
  useEffect(() => {
    const word = words[wordIndex];
    const delay = deleting ? 42 : text === word ? 1450 : 92;
    const timer = window.setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text.length === 0) { setDeleting(false); setWordIndex((v) => (v+1)%words.length); }
      else setText(deleting ? word.slice(0,text.length-1) : word.slice(0,text.length+1));
    },delay);
    return () => window.clearTimeout(timer);
  },[text,deleting,wordIndex]);
  return <span className="typewriter-text">{text}<i className="type-caret" /></span>;
}

function Heading({eyebrow,title,accent,description}:{eyebrow:string;title:string;accent:string;description:string}) {
  return <div className="section-heading"><p className="eyebrow"><i />{eyebrow}</p><h2>{title} <span>{accent}</span></h2><p className="section-description">{description}</p></div>;
}

export default function Home() {
  const [loading,setLoading] = useState(true);
  const [menuOpen,setMenuOpen] = useState(false);
  const [activeFaq,setActiveFaq] = useState<number|null>(0);
  useEffect(() => { const t = window.setTimeout(() => setLoading(false),1050); return () => window.clearTimeout(t); },[]);
  return <>
    <AnimatePresence>{loading && <motion.div className="loading-screen" initial={{opacity:1}} exit={{opacity:0}} transition={{duration:.55}}>
      <motion.div className="loader-orbit" animate={{rotate:360}} transition={{duration:2.4,repeat:Infinity,ease:"linear"}}><span>A</span></motion.div>
      <p>AMAN <b>JHA</b></p><div className="loader-line"><i /></div>
    </motion.div>}</AnimatePresence>
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" /><div className="grid-overlay" />
      <header className="site-header">
        <a className="brand" href="#home"><span className="brand-mark">A</span><span>AMAN<span className="brand-accent">.</span></span></a>
        <nav className="desktop-nav">{nav.map(([label,href])=><a key={label} href={href}>{label}</a>)}</nav>
        <a className="header-cta" href="#contact">Let&apos;s connect <ArrowUpRight size={15}/></a>
        <button className="mobile-menu-button" onClick={()=>setMenuOpen(v=>!v)} aria-label="Toggle navigation">{menuOpen?<X size={22}/>:<Menu size={22}/>}</button>
      </header>
      <AnimatePresence>{menuOpen && <motion.nav className="mobile-nav" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
        {nav.map(([label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)}>{label}<ArrowUpRight size={15}/></a>)}
      </motion.nav>}</AnimatePresence>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="availability-pill" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:1.15}}><i className="status-dot"/> CURIOUS MIND. BUILDER&apos;S MINDSET.</motion.div>
            <motion.p className="hero-greeting" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:1.22}}>Hello, I&apos;m</motion.p>
            <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.3}}>Aman Kumar<br/><span>Jha<span className="hero-period">.</span></span></motion.h1>
            <motion.div className="hero-role" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.5}}><span>I&apos;m a</span><Typewriter/></motion.div>
            <motion.p className="hero-description" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:1.62}}>I explore how intelligent technology can solve meaningful problems. I&apos;m learning, experimenting and turning ideas into useful digital experiences.</motion.p>
            <motion.div className="hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:1.76}}>
              <a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button-ghost" href="#about">More about me <ArrowDown size={16}/></a>
            </motion.div>
            <motion.div className="hero-socials" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.9}}><span>FIND ME ON</span><a href="https://github.com/amanjha-x07" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a><a href="https://www.linkedin.com/in/aman-kumar-jha07/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a></motion.div>
          </div>
          <motion.div className="hero-visual" initial={{opacity:0,scale:.88}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:1.35}}>
            <div className="visual-glow"/><div className="orbit orbit-outer"/><div className="orbit orbit-inner"/>
            <div className="visual-core"><BrainCircuit size={62} strokeWidth={1.15}/><span>THINK • BUILD • LEARN</span></div>
            <div className="float-chip chip-top"><Cpu size={16}/> ARTIFICIAL INTELLIGENCE</div><div className="float-chip chip-right"><Code2 size={16}/> CODE & CREATE</div><div className="float-chip chip-bottom"><Sparkles size={16}/> IDEAS INTO IMPACT</div>
            <div className="visual-index">01 <span>/ 04</span></div>
          </motion.div>
          <a className="scroll-cue" href="#about"><i/> SCROLL TO EXPLORE</a>
        </section>

        <section className="about-section section-wrap" id="about">
          <Heading eyebrow="A LITTLE INTRODUCTION" title="More than a" accent="student." description="A curious learner exploring the intersection of technology, creativity and problem-solving."/>
          <div className="about-grid">
            <motion.div className="portrait-frame" initial={{opacity:0,x:-25}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.2}}>
              <i className="portrait-corner corner-tl"/><i className="portrait-corner corner-br"/>
              <img src="/IMG_20261130_182528.jpg" alt="Portrait of Aman Kumar Jha"/>
              <div className="portrait-label"><i className="status-dot"/> LEARNING IN PUBLIC</div>
            </motion.div>
            <motion.div className="about-copy" initial={{opacity:0,x:25}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.2}}>
              <p className="about-lead">I&apos;m Aman — an AI &amp; ML student who enjoys understanding how things work and building things that make a difference.</p>
              <p className="body-copy">I&apos;m currently studying Artificial Intelligence and Machine Learning at IES College of Technology, Bhopal. My focus is on strengthening my fundamentals, learning by building and exploring practical applications of AI.</p>
              <p className="body-copy">One of my key projects is StudyMate AI, a learning assistant designed to make studying more accessible through explanations, smart notes, quizzes and adaptive practice.</p>
              <div className="about-facts"><div><GraduationCap size={19}/><span><b>Education</b><small>AI &amp; Machine Learning</small></span></div><div><BrainCircuit size={19}/><span><b>Interest</b><small>Artificial Intelligence</small></span></div></div>
              <a className="text-link" href="https://github.com/amanjha-x07" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={16}/></a>
            </motion.div>
          </div>
        </section>

        <section className="motto-band"><div className="section-wrap motto-inner"><span className="motto-mark">“</span><p>Turning curiosity into code,<br/><span>and ideas into possibilities.</span></p><small>A MINDSET, NOT A FINISH LINE.</small></div></section>

        <section className="skills-section section-wrap" id="skills">
          <Heading eyebrow="WHAT I&apos;M WORKING WITH" title="Tools for the" accent="journey." description="A growing toolkit. I focus on understanding the fundamentals and improving through consistent practice."/>
          <div className="skills-grid">{skills.map((skill,index)=>{const Icon=skill.icon;return <motion.div className="skill-card" key={skill.name} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*.045}}><div className="skill-icon"><Icon size={21}/></div><div><h3>{skill.name}</h3><p>{skill.group}</p></div><ArrowUpRight className="skill-arrow" size={17}/></motion.div>})}</div>
          <p className="skills-footnote"><Sparkles size={14}/> Skills are a work in progress — always learning, always improving.</p>
        </section>

        <section className="focus-section">
          <div className="section-wrap"><Heading eyebrow="MY AREAS OF INTEREST" title="What drives" accent="me." description="The kinds of challenges and ideas I enjoy exploring."/>
            <div className="focus-grid">
              <motion.article className="focus-card focus-featured" whileHover={{y:-5}}><div className="focus-icon"><BrainCircuit size={25}/></div><small>01 / EXPLORE</small><h3>Artificial Intelligence</h3><p>Understanding intelligent systems and exploring how AI can make learning and everyday tasks more helpful.</p><i/></motion.article>
              <motion.article className="focus-card" whileHover={{y:-5}}><div className="focus-icon"><Code2 size={25}/></div><small>02 / BUILD</small><h3>Software Development</h3><p>Creating practical digital tools and improving the way I design, develop and solve problems.</p><i/></motion.article>
              <motion.article className="focus-card" whileHover={{y:-5}}><div className="focus-icon"><Lightbulb size={25}/></div><small>03 / IMPROVE</small><h3>Continuous Learning</h3><p>Building strong fundamentals, staying curious and treating every project as a chance to grow.</p><i/></motion.article>
            </div>
          </div>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <Heading eyebrow="SELECTED WORK" title="Ideas made" accent="real." description="A project built around a simple belief: learning should feel more accessible."/>
          <motion.article className="project-card" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}}>
            <div className="project-visual"><div className="project-window"><div className="window-bar"><i/><i/><i/><small>STUDYMATE AI</small></div><div className="mock-content"><div className="mock-side"><i/><i/><i/><i/></div><div className="mock-main"><b>Hello, learner<span>.</span></b><small>What would you like to understand today?</small><div className="mock-prompt">Ask anything or upload a question... <ArrowUpRight size={15}/></div><div className="mock-tools"><i>Explain</i><i>Solve</i><i>Smart Notes</i><i>Quiz</i></div></div></div></div><div className="project-orbit project-orbit-one"/><div className="project-orbit project-orbit-two"/></div>
            <div className="project-info"><p className="project-kicker"><i className="status-dot"/> FEATURED PROJECT</p><h3>StudyMate <span>AI.</span></h3><p className="project-description">A multilingual AI-powered learning assistant that helps students understand concepts, solve questions, create smart notes, take quizzes and practice adaptively.</p><div className="project-tags"><span>React</span><span>TypeScript</span><span>Gemini AI</span><span>Firebase</span><span>Node.js</span></div><a className="button-primary project-button" href="https://github.com/amanjha-x07/studymate-ai-project" target="_blank" rel="noreferrer">View project repository <ExternalLink size={16}/></a></div>
          </motion.article>
        </section>

        <section className="journey-section section-wrap" id="journey">
          <Heading eyebrow="THE PROCESS" title="My learning" accent="journey." description="Not a race to the finish — a steady process of learning, building and getting better."/>
          <div className="timeline">{journey.map((item,index)=><motion.div className="timeline-item" key={item.n} initial={{opacity:0,x:index%2===0?-18:18}} whileInView={{opacity:1,x:0}} viewport={{once:true}}><div className="timeline-marker">{item.n}</div><div className="timeline-card"><small>{item.tag}</small><h3>{item.title}</h3><p>{item.desc}</p></div></motion.div>)}</div>
        </section>

        <section className="faq-section section-wrap" id="faq">
          <Heading eyebrow="GOOD QUESTIONS" title="A few things" accent="about me." description="Some quick answers to help you get to know what I do."/>
          <div className="faq-list">{faqs.map((faq,index)=><div className={"faq-item "+(activeFaq===index?"faq-active":"")} key={faq.q}><button className="faq-question" onClick={()=>setActiveFaq(activeFaq===index?null:index)} aria-expanded={activeFaq===index}><span><small>0{index+1}</small>{faq.q}</span><ChevronDown size={19}/></button><AnimatePresence initial={false}>{activeFaq===index&&<motion.div className="faq-answer" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.25}}><p>{faq.a}</p></motion.div>}</AnimatePresence></div>)}</div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel"><div className="contact-orb"/><div className="contact-copy"><p className="eyebrow"><i/> OPEN A CONVERSATION</p><h2>Have an idea?<br/><span>Let&apos;s connect.</span></h2><p>I&apos;m always interested in learning, exchanging ideas and connecting with people who enjoy building useful things.</p></div><div className="contact-actions"><a className="button-primary" href="https://www.linkedin.com/in/aman-kumar-jha07/" target="_blank" rel="noreferrer"><Linkedin size={17}/> Connect on LinkedIn <ArrowUpRight size={16}/></a><a className="button-ghost" href="https://github.com/amanjha-x07" target="_blank" rel="noreferrer"><Github size={17}/> Follow on GitHub <ArrowUpRight size={16}/></a></div></div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">A</span><span>AMAN<span className="brand-accent">.</span></span></a><p>Learning with curiosity. Building with purpose.</p><div className="footer-right"><a href="https://github.com/amanjha-x07" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://www.linkedin.com/in/aman-kumar-jha07/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><span>© {new Date().getFullYear()} Aman Jha</span></div></footer>
    </div>
  </>;
}
