import React, { useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, Braces, Server, BriefcaseBusiness, GraduationCap,
  ExternalLink, Download, MapPin, Sparkles
} from "lucide-react";

// Update these values with your real contact details and profile links.
const profile = {
  name: "Ameen P S",
  title: "Python & Odoo Developer",
  location: "Kerala, India",
  email: "ameenps101@gmail.com",
  linkedin: "https://www.linkedin.com/in/ameen-ps-a7a620294/",
  github: "https://github.com/ameenps",
};


const skills = [
  {
    group: "Programming",
    items: [
      { name: "Python", level: 85 },
      { name: "JavaScript", level: 70 },
      { name: "HTML5", level: 85 },
      { name: "CSS3", level: 80 },
    ],
  },
  {
    group: "Frameworks & ERP",
    items: [
      { name: "Django", level: 80 },
      { name: "Django REST Framework", level: 75 },
      { name: "Odoo 18/19", level: 85 },
      { name: "React.js", level: 65 },
      { name: "OWL", level: 65 },
    ],
  },
  {
    group: "Database & APIs",
    items: [
      { name: "PostgreSQL", level: 75 },
      { name: "REST APIs", level: 80 },
      { name: "XML", level: 75 },
    ],
  },
  {
    group: "Tools",
    items: [
      { name: "Git", level: 70 },
      { name: "GitHub", level: 75 },
      { name: "Postman", level: 70 },
    ],
  },
];


const projects = [
  {
    number: "01",
    name: "Juicy Outlet Financial Management Application",
    category: "Odoo 19 · Financial Management",
    description: "An Odoo-based application for managing outlet-wise daily sales, payment collections, expenses and financial dashboards.",
    stack: ["Python", "Odoo 19", "PostgreSQL", "JavaScript", "OWL", "XML", "SCSS"],
    featured: true,
    note: "MCA Mini Project"
  },
  {
    number: "02",
    name: "Hospital Management",
    category: "Odoo Custom Module",
    description: "A custom Odoo module with patient, doctor and appointment management, including appointment reference sequencing.",
    stack: ["Python", "Odoo", "XML", "PostgreSQL"],
  },
  {
    number: "03",
    name: "Library Management",
    category: "Odoo Custom Module",
    description: "A library workflow module for maintaining book records, library members and book issue transactions.",
    stack: ["Python", "Odoo", "XML", "PostgreSQL"],
  },
  {
    number: "04",
    name: "Sale Reference Number",
    category: "Odoo Customization",
    description: "An Odoo Sales customization that adds a reference number to sales documents and includes a quotation warning wizard.",
    stack: ["Python", "Odoo", "XML"],
  },
  {
    number: "05",
    name: "Service Request Management",
    category: "Odoo 19 Custom Module",
    description: "A custom service request workflow built as an Odoo 19 module, with request records and reporting components.",
    stack: ["Python", "Odoo 19", "XML", "PostgreSQL"],
  },
];

const experience = [
  {
    role: "Odoo Developer Intern",
    company: "Codency Technologies",
    period: "Apr 2026 – Present",
    details: "Working with Odoo development, custom modules, business workflows and ERP application enhancements."
  },
  {
    role: "Full Stack Python Django Intern",
    company: "One Team Solutions",
    period: "6-month internship",
    details: "Gained practical experience in Python and Django-based full-stack web application development."
  },
  {
    role: "Python FastAPI Developer Intern",
    company: "Springreen",
    period: "Internship",
    details: "Worked with Python-based backend development using FastAPI."
  },
  {
    role: "Django Intern",
    company: "Perpex",
    period: "Remote internship opportunity · Jul 2025",
    details: "Django-focused remote internship opportunity."
  },
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institute: "Ilahia College of Engineering and Technology",
    period: "Currently pursuing",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institute: "Ilahia College, Mahatma Gandhi University",
    period: "Jan 2020 – May 2023",
    result: "CGPA: 6.5 / 10",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">A</span>
          <span>AMEEN P S<span className="brand-dot"></span></span>
        </a>

        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {navItems.map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="availability-dot" /> OPEN TO OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Ameen <span>P S</span><i>.</i></h1>
            <h2>Building useful digital products with <span>Python & Odoo.</span></h2>
            <p className="hero-description">
              I'm a developer focused on Python, Django and Odoo ERP.
              I enjoy turning business requirements into practical applications,
              clean workflows and reliable backend solutions.
            </p>
            
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>

            <a className="button button-secondary" href="#contact">
              Contact me <Mail size={16} />
            </a>

            <a
              className="button button-secondary"
              href="/resume.pdf"
              download="Ameen-PS-Resume.pdf"
            >
              Download Resume <Download size={16} />
            </a>
          </div>

            <div className="hero-meta">
              <span><MapPin size={15} /> {profile.location}</span>
              <span className="meta-divider" />
              <span>Python · Django · Odoo</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="photo-frame">
              <div className="photo-glow" />
              <img
                className="profile-photo"
                src="/images/ameen.jpg"
                alt="Ameen P S"
              />
              <div className="photo-caption"><span className="caption-line" /> Developer / Problem Solver</div>
            </div>
            <div className="floating-card floating-card-top">
              <Code2 size={18} />
              <div><strong>Clean code</strong><small>Thoughtful solutions</small></div>
            </div>
            <div className="floating-card floating-card-bottom">
              <Sparkles size={18} />
              <div><strong>Always learning</strong><small>Building every day</small></div>
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
          </div>
          <a href="#about" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind. <span>Practical builder.</span></>} />
          <div className="about-grid">
            <div className="about-main">
              <p className="large-copy">
                I’m a software developer who enjoys creating applications that solve
                real business problems.
              </p>
              <p>
                My development journey includes Python and Django web development,
                REST API development, PostgreSQL and Odoo ERP customization.
                I am currently building my expertise in Odoo development and learning
                how ERP systems support real business operations.
              </p>
              <p>
                I value readable code, continuous learning and understanding the
                requirement before choosing a technical solution.
              </p>
            </div>
            <div className="about-aside">
              <div className="stat-card"><strong>Python</strong><span>Primary programming language</span></div>
              <div className="stat-card"><strong>Odoo 19</strong><span>Current ERP development focus</span></div>
              <div className="stat-card"><strong>Backend</strong><span>APIs, databases and business logic</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <SectionHeading eyebrow="WHAT I WORK WITH" title={<>My technical <span>toolkit.</span></>} description="Technologies and tools I have worked with during learning, internships and project development." />
          
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <article className="skill-card" key={skill.group}>
                  <div className="skill-icon">
                    {[<Code2 />, <Braces />, <Database />, <Server />][index]}
                  </div>

                  <h3>{skill.group}</h3>

                  <div className="skill-bars">
                    {skill.items.map((item, i) => (
                      <div className="skill-bar-item" key={item.name}>
                        <div className="skill-bar-info">
                          <span>{item.name}</span>
                          <span>{item.level}%</span>
                        </div>

                        <div className="skill-bar-track">
                          <div
                            className="skill-bar-fill"
                            style={{
                              "--skill-level": `${item.level}%`,
                              "--bar-delay": `${i * 0.12}s`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>

        </section>

        <section className="section-wrap section-block" id="experience">
          <SectionHeading eyebrow="MY JOURNEY" title={<>Experience & <span>internships.</span></>} description="Practical exposure to backend development, web applications and ERP customization." />
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
                <div className="timeline-content">
                  <div className="timeline-top"><div><h3>{item.role}</h3><h4>{item.company}</h4></div><span className="period">{item.period}</span></div>
                  <p>{item.details}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title={<>Projects I've <span>built.</span></>} description="A selection of academic and practical development work. Project repositories and live demos can be added when available." />
          <div className="projects-grid">
            {projects.map(project => (
              <article className={`project-card ${project.featured ? "project-featured" : ""}`} key={project.number}>
                <div className="project-topline"><span>{project.number} / 05</span><span className="project-category">{project.category}</span></div>
                <div className="project-symbol"><BriefcaseBusiness size={22} /></div>
                <h3>{project.name}</h3>
                {project.note && <span className="project-note">{project.note}</span>}
                <p>{project.description}</p>
                <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="project-footer"><span>PROJECT OVERVIEW</span><ArrowUpRight size={17} /></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="education">
          <SectionHeading eyebrow="ACADEMIC BACKGROUND" title={<>Learning is a <span>journey.</span></>} />
          <div className="education-grid">
            {education.map(item => (
              <article className="education-card" key={item.degree}>
                <div className="education-icon"><GraduationCap size={22} /></div>
                <span className="education-period">{item.period}</span>
                <h3>{item.degree}</h3>
                <p>{item.institute}</p>
                {item.result && <span className="education-result">{item.result}</span>}
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section section-wrap section-block" id="contact">
          <div className="contact-panel">
            <div className="contact-orb" />
            <span className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</span>
            <h2>Let's build something <span>meaningful.</span></h2>
            <p>I'm interested in opportunities where I can learn, contribute and grow as a developer.</p>
            <a className="button button-primary" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={17} /></a>
            <div className="social-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ExternalLink size={13} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ExternalLink size={13} /></a>
              <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">A</span><span>AMEEN P S <span className="brand-dot"></span></span></a>
        <p>Designed & built by Ameen P S · {new Date().getFullYear()}</p>
        <a className="back-top" href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
