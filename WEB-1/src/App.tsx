import { useMemo } from 'react'
import './App.css'

// Demo data
const projects = [
  {
    title: 'Project Atlas',
    description: 'A responsive dashboard built with React, TypeScript, and Chart.js for real-time analytics.',
    tags: ['React', 'TypeScript', 'Chart.js', 'Vite'],
    image: 'https://images.unsplash.com/photo-1551281044-8e8b71d2bd5a?q=80&w=1200&auto=format&fit=crop',
    link: '#',
    source: '#',
  },
  {
    title: 'Nimbus UI Library',
    description: 'A tiny, accessible component library featuring composable primitives and dark-mode support.',
    tags: ['Library', 'Accessibility', 'CSS'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
    link: '#',
    source: '#',
  },
  {
    title: 'Voyager Portfolio',
    description: 'A blazing fast portfolio template optimized for Lighthouse performance and SEO.',
    tags: ['SEO', 'Performance', 'Vite'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
    link: '#',
    source: '#',
  },
]

const skills = [
  'TypeScript', 'React', 'Node.js', 'CSS', 'HTML', 'Vite', 'REST', 'GraphQL', 'Git', 'Testing'
]

function Section({ id, title, children }: { id: string; title?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section">
      {title && <h2 className="section-title">{title}</h2>}
      {children}
    </section>
  )
}

function Tag({ text }: { text: string }) {
  return <span className="tag">{text}</span>
}

export default function App() {
  const year = useMemo(() => new Date().getFullYear(), [])

  const scrollTo = (hash: string) => {
    const el = document.querySelector(hash)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="site">
      {/* Navbar */}
      <header className="navbar">
        <div className="nav-inner">
          <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); scrollTo('#home') }}>Qodo Dev</a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('#about') }}>About</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('#projects') }}>Projects</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); scrollTo('#skills') }}>Skills</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }}>Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <Section id="home">
        <div className="hero">
          <div className="hero-text">
            <p className="eyebrow">Hello, I'm</p>
            <h1 className="title-xl">Alex Carter</h1>
            <p className="subtitle">Front‑End Engineer crafting fast, accessible web apps with React & TypeScript.</p>
            <div className="cta">
              <button className="btn primary" onClick={() => scrollTo('#projects')}>View Projects</button>
              <button className="btn ghost" onClick={() => scrollTo('#contact')}>Contact Me</button>
            </div>
          </div>
          <div className="hero-media">
            <img
              src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1200&auto=format&fit=crop"
              alt="Decorative desk setup"
              className="hero-img"
              loading="lazy"
            />
          </div>
        </div>
      </Section>

      {/* About */}
      <Section id="about" title="About">
        <div className="about">
          <p>
            I specialize in building performant, maintainable interfaces with modern tooling. I enjoy design systems,
            component architecture, and shipping delightful UX. When not coding, you can find me sketching or exploring
            new coffee spots.
          </p>
          <ul className="highlights">
            <li>5+ years of experience with React and TypeScript</li>
            <li>Focus on accessibility (WCAG) and performance (Lighthouse 90+)</li>
            <li>Strong collaboration with product and design teams</li>
          </ul>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects">
        <div className="grid projects">
          {projects.map((p) => (
            <article key={p.title} className="card project">
              <img src={p.image} alt="Project preview" className="project-img" loading="lazy" />
              <div className="project-body">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <Tag key={t} text={t} />
                  ))}
                </div>
                <div className="project-actions">
                  <a className="btn small" href={p.link} target="_blank" rel="noreferrer">Live</a>
                  <a className="btn small ghost" href={p.source} target="_blank" rel="noreferrer">Code</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Skills">
        <div className="skills">
          {skills.map((s) => (
            <span className="badge" key={s}>{s}</span>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact">
        <div className="contact">
          <div className="contact-card">
            <p>
              Want to collaborate or have a role in mind? I’m open to freelance and full‑time opportunities.
            </p>
            <div className="contact-actions">
              <a className="btn primary" href="mailto:alex.carter@example.com">Email Me</a>
              <a className="btn ghost" href="#" target="_blank" rel="noreferrer">Download Resume</a>
            </div>
          </div>
        </div>
      </Section>

      <footer className="footer">
        <p>© {year} Alex Carter · Built with React + TypeScript</p>
      </footer>
    </div>
  )
}
