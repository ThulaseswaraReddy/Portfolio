import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, MotionConfig } from 'framer-motion'
import { Menu, X, ArrowUp, Github, Linkedin, Code2, Mail, GraduationCap, Trophy } from 'lucide-react'
import { name, email, socials, nav, skills, projects, education } from './data'
import { Section, Ext } from './ui'
import Certificates from './Certificates'
import './index.css'
const icons = { GitHub: Github, LinkedIn: Linkedin, LeetCode: Code2 }
const Socials = () => <div className="flex flex-wrap gap-3">{socials.map(([n, u]) => { const I = icons[n]; return <Ext key={n} href={u}><I size={18}/>{n}</Ext> })}</div>
const Links = ({ onClick }) => nav.map(n => <a key={n} className="py-1 hover:text-teal-300" href={'#' + n.toLowerCase()} onClick={onClick}>{n}</a>)

function App() {
  const [open, setOpen] = useState(false)
  const send = e => {
    e.preventDefault()
    const f = new FormData(e.target)
    location.href = `mailto:${email}?subject=${encodeURIComponent('Portfolio message from ' + f.get('name'))}&body=${encodeURIComponent(f.get('message') + '\n\nReply to: ' + f.get('email'))}`
  }
  return <MotionConfig reducedMotion="user">
    <header id="top" className="sticky top-0 z-40 border-b border-white/10 bg-[#0f1026]/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-bold text-white">Thulaseswara Reddy</a>
        <div className="hidden gap-5 text-sm lg:flex"><Links/></div>
        <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </nav>
      {open && <div className="flex flex-col px-5 pb-4 lg:hidden"><Links onClick={() => setOpen(false)}/></div>}
    </header>
    <main>
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-20 md:grid-cols-[2fr_1fr]">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
          <h1 className="grad text-5xl font-extrabold leading-tight sm:text-7xl">{name}</h1>
          <p className="mt-4 text-xl font-semibold text-white">Aspiring Software Engineer | Python Developer | AI/ML Enthusiast</p>
          <p className="my-5 max-w-xl">I’m a 2027 B.Tech CSE (AI) student who builds web applications with Python, Flask and the MERN stack, and I’m exploring machine learning.</p>
          <div className="mb-4 flex flex-wrap gap-3"><a className="btn solid" href="#projects">View My Projects</a><a className="btn" href="#contact">Contact Me</a></div>
          <Socials/>
        </motion.div>
        <img src="/profile.jpg" alt={name} width="288" height="288" className="mx-auto aspect-square w-56 rounded-full border-2 border-violet-400 object-cover md:w-full md:max-w-72"/>
      </div>
      <Section id="about" title="About me">
        <p className="max-w-2xl text-lg">I’m studying Computer Science and Engineering (Artificial Intelligence) at SVR Engineering College, Nandyal. I work mainly in Python and JavaScript, and have built two web applications with authentication and databases. I practise problem solving on LeetCode, enjoy learning on my own, and am looking for a software engineering, Python or AI role where I can contribute and keep growing.</p>
      </Section>
      <Section id="skills" title="Technical skills">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(skills).map(([k, v]) => <div key={k} className="card"><h3 className="mb-3 font-bold">{k}</h3><div className="flex flex-wrap gap-2">{v.map(s => <span key={s} className="rounded-full bg-white/10 px-3 py-1 text-sm">{s}</span>)}</div></div>)}</div>
      </Section>
      <Section id="projects" title="Projects">
        <div className="grid gap-6 md:grid-cols-2">{projects.map(p => <motion.article key={p.title} whileHover={{y:-6}} className="card flex flex-col gap-3">
          <p className="text-sm font-semibold text-teal-300">{p.tag}</p><h3 className="text-2xl font-bold">{p.title}</h3>
          <p>{p.overview}</p><p><b className="text-white">Problem it solves: </b>{p.problem}</p>
          <ul className="list-disc pl-5">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
          <p className="text-sm text-violet-300">{p.tech.join(', ')}</p>
          <div className="mt-auto flex gap-3 pt-2"><Ext href={p.live} className="btn solid">Live demo</Ext><Ext href={p.code}><Github size={18}/>Code</Ext></div>
        </motion.article>)}</div>
      </Section>
      <Section id="education" title="Education">
        <ol className="border-l-2 border-violet-400">{education.map(([y, d, s, m]) => <li key={y} className="mb-7 pl-6"><p className="text-teal-300">{y}</p><h3 className="flex gap-2 text-lg font-bold"><GraduationCap className="shrink-0"/>{d}</h3><p>{s}. {m}</p></li>)}</ol>
      </Section>
      <Section id="certifications" title="Certifications"><Certificates/></Section>
      <Section id="achievements" title="Achievements">
        <div className="grid gap-4 sm:grid-cols-3">{[['100+ problems','Data structures and algorithms solved on LeetCode'],['Oracle certified','AI Database Foundations Associate, 2026'],['98% and 93%','SSC and Intermediate results']].map(([t, d]) => <div key={t} className="card"><Trophy className="mb-3 text-fuchsia-300"/><h3 className="text-xl font-bold">{t}</h3><p>{d}</p></div>)}</div>
      </Section>
      <Section id="contact" title="Contact me">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4"><a className="flex items-center gap-2 break-all text-teal-300" href={'mailto:' + email}><Mail className="shrink-0"/>{email}</a><Socials/></div>
          <form onSubmit={send} className="card space-y-3">
            {['name','email'].map(f => <label key={f} className="block capitalize">{f}<input required name={f} type={f === 'email' ? 'email' : 'text'} className="mt-1 w-full rounded-lg bg-black/30 p-3"/></label>)}
            <label className="block">Message<textarea required name="message" rows="4" className="mt-1 w-full rounded-lg bg-black/30 p-3"/></label>
            <button className="btn solid">Send Message</button>
            <p className="text-sm">This opens your email app with the message filled in.</p>
          </form>
        </div>
      </Section>
    </main>
    <footer className="space-y-4 border-t border-white/10 px-5 py-10 text-center">
      <p className="font-bold text-white">{name}</p><p>Building with Python, the web and AI.</p>
      <div className="flex flex-wrap justify-center gap-4 text-sm"><Links/></div>
      <div className="flex justify-center"><Socials/></div>
      <p className="text-sm">© {new Date().getFullYear()} {name}</p>
    </footer>
    <a href="#top" aria-label="Back to top" className="btn solid fixed bottom-4 right-4 z-30 !p-3"><ArrowUp size={18}/></a>
  </MotionConfig>
}
createRoot(document.getElementById('root')).render(<App/>)
