import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Code2, Cpu, Github, Globe2, LockKeyhole, Terminal } from 'lucide-react';
import './index.css';

const skills = [
  { icon: Code2, title: 'Software development', detail: 'Python, C/C++, JavaScript, and web fundamentals' },
  { icon: Terminal, title: 'Linux & systems', detail: 'Linux environments, troubleshooting, and operating systems' },
  { icon: LockKeyhole, title: 'Cybersecurity', detail: 'Networking fundamentals and ethical security learning' },
  { icon: Cpu, title: 'Computer systems', detail: 'Hardware architecture, embedded systems, and automation' },
];

function App() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#top"><span className="brand-mark">L</span> lupin<span className="accent">_2</span></a>
        <div className="nav-links">
          <a href="#about">About</a><a href="#focus">Focus</a><a href="#projects">Projects</a>
          <a className="nav-cta" href="https://github.com/lupin-2" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
        </div>
      </nav>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot"/> OPEN TO LEARNING & BUILDING</p>
          <h1>Curious by nature.<br/><span>Builder by practice.</span></h1>
          <p className="intro">I'm Arsene Hirwa — an aspiring technology professional exploring software, cybersecurity, Linux, and the systems behind the technology we use every day.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button secondary" href="https://github.com/lupin-2" target="_blank" rel="noreferrer"><Github size={17}/> GitHub profile</a>
          </div>
        </div>
        <div className="terminal-card" aria-label="Terminal illustration">
          <div className="terminal-top"><div className="window-dots"><i/><i/><i/></div><span>arsene@lab: ~</span><span className="terminal-lock">●</span></div>
          <div className="terminal-body">
            <p><b>guest@lupin</b>:~$ whoami</p><h2>technology explorer</h2>
            <p><b>guest@lupin</b>:~$ interests --list</p>
            <ul><li>software_development</li><li>cybersecurity</li><li>linux_and_systems</li><li>computer_architecture</li></ul>
            <p><b>guest@lupin</b>:~$ <span className="cursor">▌</span></p>
          </div>
        </div>
        <div className="hero-glow"/>
      </section>

      <section className="section wrap" id="about">
        <div className="section-heading"><p className="eyebrow">01 / ABOUT</p><h2>Learning how things work.<br/><span>Building things that matter.</span></h2></div>
        <p className="section-text">I enjoy taking technology apart conceptually, understanding how its pieces connect, and turning what I learn into practical experiments. My goal is to grow into a well-rounded technology professional through consistent practice, curiosity, and real projects.</p>
      </section>

      <section className="section wrap" id="focus">
        <div className="section-heading"><p className="eyebrow">02 / TECHNICAL INTERESTS</p><h2>What I'm exploring</h2></div>
        <div className="skill-grid">{skills.map(({icon: Icon, title, detail}) => <article className="skill-card" key={title}><div className="skill-icon"><Icon size={21}/></div><h3>{title}</h3><p>{detail}</p></article>)}</div>
        <p className="note">These are current learning areas, not claims of professional expertise.</p>
      </section>

      <section className="section wrap" id="projects">
        <div className="section-heading"><p className="eyebrow">03 / PROJECTS</p><h2>Work in progress</h2></div>
        <div className="project-card">
          <div className="project-symbol"><Globe2 size={25}/></div>
          <div><p className="project-kicker">FEATURED PROJECT</p><h3>Personal portfolio</h3><p>A home for my experiments, software projects, technical notes, and progress as I learn.</p><div className="tags"><span>React</span><span>Vite</span><span>CSS</span></div></div>
          <a className="project-link" href="https://github.com/lupin-2/arsene-s-portfolio" target="_blank" rel="noreferrer" aria-label="View portfolio repository"><ArrowUpRight/></a>
        </div>
        <p className="note">More projects will be added as they are built and documented.</p>
      </section>

      <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-mark">L</span> lupin<span className="accent">_2</span></a><p>Always learning. Always building. Always curious.</p><a href="https://github.com/lupin-2" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a></footer>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
