import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, NavLink, Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Download, Mail, MapPin, Terminal, Shield, Network, Code2, Menu, X, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { profile, skills, projects, about } from './data';
import { publicUrl } from './publicUrl';
import './style.css';
const reveal = { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .1 }, transition: { duration: .55 } };
function Tag({ children }) { return <span className="tag">{children}</span> }
function SectionHead({ eyebrow, title, description }) { return <motion.div {...reveal} className="mb-9"><p className="eyebrow">{eyebrow}</p><h2 className="heading">{title}</h2>{description && <p className="body-copy mt-3 max-w-2xl">{description}</p>}</motion.div> }
function Nav() { const [open, setOpen] = useState(false); const links = [['/', 'Home'], ['/projects', 'Projects'], ['/experience', 'Experience'], ['/about', 'About'], ['/contact', 'Contact']]; return <header className="sticky top-0 z-50 border-b border-cream/60 bg-night/85 backdrop-blur-xl"><div className="container-wrap flex items-center justify-between h-20"><Link to="/" className="font-mono font-bold text-lg tracking-tight text-cream">JP<span className="text-cream">.</span> <span className="text-xs text-cream font-normal hidden sm:inline">/ ENGINEERING</span></Link><nav className="hidden md:flex gap-7">{links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'text-cream underline decoration-cream decoration-2 underline-offset-8' : 'text-muted'}`}>{label}</NavLink>)}</nav><button className="md:hidden text-cream" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>{open && <nav className="md:hidden container-wrap pb-5 flex flex-col gap-4">{links.map(([to, label]) => <NavLink onClick={() => setOpen(false)} key={to} to={to} className="nav-link text-muted">{label}</NavLink>)}</nav>}</header> }
function Footer() { return <footer className="border-t border-cream/60 mt-24"><div className="container-wrap py-8 flex flex-col sm:flex-row gap-3 justify-between text-sm text-muted"><span>© {new Date().getFullYear()} {profile.name}</span><span>Designed for curiosity. Built with React.</span></div></footer> }
function Layout({ children }) { return <div className="min-h-screen flex flex-col"><Nav /><main className="flex-1">{children}</main><Footer /></div> }
function ProjectCard({ project, index }) { const cover = project.images?.[0]; return <motion.article {...reveal} transition={{ duration: .5, delay: index * .06 }} className="project-card group"><div className="flex items-center justify-between mb-8"><span className="eyebrow !mb-0">{project.type}</span><ArrowUpRight className="text-muted group-hover:text-cream transition-colors" size={20} /></div>{cover && <img className="project-cover" src={cover.src} alt={cover.alt} loading="lazy" />}<h3 className="text-xl sm:text-2xl font-semibold mb-3 group-hover:text-cream transition-colors">{project.title}</h3><p className="body-copy mb-6">{project.description}</p><div className="flex flex-wrap gap-2 mb-7">{project.stack.map(t => <Tag key={t}>{t}</Tag>)}</div><Link className="stretched-link text-sm font-semibold text-cream inline-flex gap-2 items-center" to={`/projects/${project.id}`}>View case study <ArrowRight size={15} /></Link></motion.article> }
function Home() {
  return (
    <>
      <section className="container-wrap relative pt-20 pb-24 md:pt-28">
        <div className="hero-glow" aria-hidden="true"><div className="hud-core" /></div>
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="relative z-10">
          <div className="mb-8">
            <div className="mb-4 flex flex-wrap gap-2" aria-hidden="true">{['SYSTEMS', 'NETWORK', 'IDENTITY', 'PERIMETER'].map(label => <span key={label} className="hud-pill"><span className="hud-dot" />{label}</span>)}</div>
            <div className="flex items-center gap-2"><span className="hud-dot" /><span className="eyebrow !mb-0">IT SUPPORT / SYSTEMS / NETWORK ENGINEERING</span></div>
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14">
            <img className="hero-portrait" src={publicUrl(about.portrait)} alt={about.portraitAlt} />
            <div>
              <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"><span className="gradient-text">{about.title}</span></h1>
              <h2 className="mb-5 text-2xl font-semibold">{about.greeting}</h2>
              {about.paragraphs.map((paragraph, index) => (
                <p key={paragraph} className={`body-copy max-w-2xl text-lg ${index === about.paragraphs.length - 1 ? 'mb-8' : 'mb-5'}`}>{paragraph}</p>
              ))}
              <div className="flex flex-wrap gap-2">{about.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
            </div>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link className="btn-primary" to="/projects">Explore projects <ArrowUpRight size={17} /></Link>
            <Link className="btn-secondary" to="/contact">Get in touch <ArrowRight size={17} /></Link>
          </div>
          <div className="mt-14 flex flex-wrap gap-6 text-sm text-muted">
            <span className="flex items-center gap-2"><MapPin size={15} className="text-cream" />{profile.location}</span>
            <span className="flex items-center gap-2"><Terminal size={15} className="text-cream" />Engineering mindset. Human-first support.</span>
          </div>
        </motion.div>
      </section>
      <section className="container-wrap py-16"><SectionHead eyebrow="01 / SELECTED WORK" title="Built in the real world." description="A mix of field deployments, IT operations, and engineering research. Sensitive client details are intentionally excluded." /><div className="grid md:grid-cols-2 gap-5">{projects.slice(0, 4).map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}</div><Link to="/projects" className="inline-flex items-center gap-2 text-cream font-semibold mt-8">All projects <ArrowRight size={18} /></Link></section>
      <section className="container-wrap py-20"><SectionHead eyebrow="02 / CAPABILITIES" title="From endpoints to infrastructure." /><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{skills.map((s, i) => <motion.div {...reveal} key={s.category} className="glass-card"><div className="mb-5 text-cream">{[<Network />, <Terminal />, <Shield />, <Code2 />][i]}</div><h3 className="font-semibold text-lg mb-4">{s.category}</h3><ul className="space-y-2 text-sm text-muted">{s.items.map(item => <li key={item}>{item}</li>)}</ul></motion.div>)}</div></section>
      <section className="container-wrap py-16"><div className="cta"><p className="eyebrow">03 / WHAT'S NEXT</p><h2 className="heading max-w-xl">Let's build something reliable.</h2><p className="body-copy mt-4 mb-7">Interested in IT infrastructure, technical support, systems engineering, or cybersecurity? Let's connect.</p><Link className="btn-primary" to="/contact">Contact me <ArrowUpRight size={17} /></Link></div></section>
    </>
  );
}
function Projects() { return <div className="container-wrap page-pad"><SectionHead eyebrow="WORK / CASE STUDIES" title="Projects & technical work." description="Real-world technical experience and academic research. These summaries are representative and avoid confidential configurations." /><div className="grid md:grid-cols-2 gap-5">{projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}</div></div> }
function ProjectDetail() { const { id } = useParams(); const p = typeof id === 'string' && /^[a-z0-9-]+$/.test(id) ? projects.find(x => x.id === id) : undefined; if (!p) return <div className="container-wrap page-pad"><h1 className="heading">Project not found.</h1><Link to="/projects" className="text-cream">Back to projects</Link></div>; return <div className="container-wrap page-pad max-w-4xl"><Link to="/projects" className="text-cream text-sm">← All projects</Link><p className="eyebrow mt-12">{p.type} / CASE STUDY</p><h1 className="heading !text-5xl mb-6">{p.title}</h1><p className="body-copy text-lg mb-10">{p.description}</p><div className="glass-card mb-8"><h2 className="text-xl font-semibold mb-4">Overview</h2><p className="body-copy">{p.detail}</p></div><div className="flex gap-2 flex-wrap">{p.stack.map(t => <Tag key={t}>{t}</Tag>)}</div>{p.images?.length ? <div className="project-gallery">{p.images.map(image => <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />)}</div> : null}{p.videos?.length ? <div className="project-videos">{p.videos.map(video => <figure key={video.src} className="glass-card"><video className="project-video" src={video.src} controls playsInline preload="metadata" /><figcaption className="mt-4"><p className="font-semibold mb-2">{video.title}</p><p className="body-copy">{video.description}</p></figcaption></figure>)}</div> : null}{!p.images?.length && !p.videos?.length ? <p className="text-muted text-sm mt-12">Add approved project images, outcomes, diagrams, and measurements here as your case study grows.</p> : null}</div> }
function Experience() { return <div className="container-wrap page-pad"><SectionHead eyebrow="BACKGROUND / EXPERIENCE" title="Hands-on, across environments." description="My work has combined remote troubleshooting, field engineering, identity administration, and support for multi-client operations." /><div className="max-w-4xl space-y-5"><div className="glass-card"><p className="eyebrow">PROFESSIONAL EXPERIENCE</p><h2 className="text-2xl font-semibold mb-2">IT Support & Systems Administration</h2><p className="body-copy mb-5">Multi-client environments · Philippines and international users</p><ul className="space-y-3 text-muted list-disc pl-5"><li>Supported Microsoft 365, Google Workspace, Active Directory, and end-user endpoints.</li><li>Performed network troubleshooting, firewall/VPN support, hardware deployments, and on-site field work.</li><li>Managed and documented incidents using Freshdesk; maintained approximately 90% SLA performance.</li><li>Provided remote troubleshooting with SyncroMSP and coordinated technical tasks across locations.</li></ul></div><div className="glass-card"><p className="eyebrow">EDUCATION / RESEARCH</p><h2 className="text-2xl font-semibold mb-2">BS Computer Engineering</h2><p className="body-copy">University of San Carlos · Cebu City</p><p className="body-copy mt-4">Research on functional electrical stimulation for finger-flexion assistance; experience with embedded systems, programming, and engineering projects.</p></div><div className="glass-card"><p className="eyebrow">LEARNING</p><h2 className="text-2xl font-semibold mb-2">Cybersecurity & Networking</h2><p className="body-copy">Currently pursuing Cisco Junior Cybersecurity Analyst training through Networking Academy. Completed Cisco Networking Basics and introductory cybersecurity training, alongside TESDA computer systems and networking coursework.</p></div></div></div> }
function AboutProfile() {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.4fr]">
      <div className="portrait-box">
        <img className="portrait-photo" src={publicUrl(about.portrait)} alt={about.portraitAlt} />
      </div>
      <div>
        <h2 className="mb-5 text-2xl font-semibold">{about.greeting}</h2>
        {about.paragraphs.map((paragraph, index) => (
          <p key={paragraph} className={`body-copy ${index === about.paragraphs.length - 1 ? 'mb-8' : 'mb-5'}`}>{paragraph}</p>
        ))}
        <div className="flex flex-wrap gap-2">{about.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
      </div>
    </div>
  );
}
function About() {
  return (
    <div className="container-wrap page-pad">
      <SectionHead eyebrow={about.eyebrow} title={about.title} />
      <AboutProfile />
    </div>
  );
}
function Contact() { return <div className="container-wrap page-pad"><SectionHead eyebrow="CONTACT / CONNECT" title="Have a technical challenge?" description="I'm interested in opportunities and conversations around IT support, infrastructure, systems engineering, and cybersecurity." /><div className="grid md:grid-cols-2 gap-5 max-w-4xl"><a href={`mailto:${profile.email}`} className="glass-card flex gap-4 items-center hover:border-cream hover:shadow-[0_0_22px_rgba(232,220,196,0.45)] transition-colors"><Mail className="text-cream" /><div><p className="font-semibold">Email</p><p className="text-muted text-sm break-all">{profile.email}</p></div><ArrowUpRight className="ml-auto text-cream" /></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="glass-card flex gap-4 items-center hover:border-cream hover:shadow-[0_0_22px_rgba(232,220,196,0.45)] transition-colors"><ExternalLink className="text-cream" /><div><p className="font-semibold">LinkedIn</p><p className="text-muted text-sm">Connect professionally</p></div><ArrowUpRight className="ml-auto text-cream" /></a><a href={profile.github} target="_blank" rel="noopener noreferrer" className="glass-card flex gap-4 items-center hover:border-cream hover:shadow-[0_0_22px_rgba(232,220,196,0.45)] transition-colors"><Code2 className="text-cream" /><div><p className="font-semibold">GitHub</p><p className="text-muted text-sm">Explore my code</p></div><ArrowUpRight className="ml-auto text-cream" /></a><a href={profile.resume} className="glass-card flex gap-4 items-center hover:border-cream hover:shadow-[0_0_22px_rgba(232,220,196,0.45)] transition-colors"><Download className="text-cream" /><div><p className="font-semibold">Résumé</p><p className="text-muted text-sm">Add resume.pdf to public folder</p></div><ArrowUpRight className="ml-auto text-cream" /></a></div></div> }
function App() { return <Layout><React.Suspense fallback={null}><RoutesWrapper /></React.Suspense></Layout> }
import { Routes, Route } from 'react-router-dom';
function RoutesWrapper() { return <Routes><Route path="/" element={<Home />} /><Route path="/projects" element={<Projects />} /><Route path="/projects/:id" element={<ProjectDetail />} /><Route path="/experience" element={<Experience />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<div className="container-wrap page-pad"><h1 className="heading">Page not found</h1><Link to="/" className="text-cream">Return home</Link></div>} /></Routes> }
const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '');
createRoot(document.getElementById('root')).render(<BrowserRouter basename={routerBasename}><App /></BrowserRouter>);