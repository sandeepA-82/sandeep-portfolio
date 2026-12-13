import React, { useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin,
  Menu, X, Cloud, Code2, Server, ShieldCheck, Workflow, Database,
  ExternalLink, Download, GraduationCap, Award, Globe2, Terminal
} from "lucide-react";

const profile = {
  name: "Hari Sandeep Annavarapu",
  shortName: "Sandeep",
  role: "Cloud & ServiceNow Developer",
  location: "Nellore, India",
  email: "sandeepannavarapu10@gmail.com",
  phone: "+91 8523802964",
  github: "https://github.com/sandeepA-82",
  linkedin: "https://linkedin.com/in/hari-sandeep-annavarapu-4631b0299"
};

const skills = [
  { title: "Programming", icon: Code2, items: ["Python", "JavaScript"] },
  { title: "ServiceNow", icon: Workflow, items: ["ServiceNow Platform", "ITSM", "Platform Administration", "Application Development", "UI Builder"] },
  { title: "Web & Backend", icon: Terminal, items: ["HTML", "CSS", "FastAPI", "MySQL"] },
  { title: "Cloud & Systems", icon: Cloud, items: ["AWS EC2", "S3", "VPC", "IAM", "ELB", "RDS", "Lambda", "AWS CI/CD", "Linux"] },
  { title: "DevOps", icon: Server, items: ["Docker", "Kubernetes (Basic)", "Terraform (Basic)", "Ansible", "Git & GitHub"] },
  { title: "Core Concepts", icon: Database, items: ["Computer Networks", "Operating Systems", "DBMS", "Data Structures & Algorithms", "System Design Basics"] }
];

const projects = [
  {
    number: "01",
    name: "AWS VPC with Public & Private Subnets",
    category: "AWS · Networking · Security",
    description: "Designed a secure VPC architecture with public and private subnets for network isolation. Configured route tables and an Internet Gateway, deployed EC2 instances with load balancing, and restricted direct access to private instances.",
    tags: ["Amazon VPC", "EC2", "Route Tables", "Internet Gateway", "Load Balancing"],
    icon: ShieldCheck
  },
  {
    number: "02",
    name: "High Availability Web Hosting on AWS",
    category: "AWS · Cloud Infrastructure",
    description: "Designed scalable web infrastructure using EC2 instances in private subnets. Implemented an Application Load Balancer (ALB) for traffic distribution and configured a NAT Gateway for secure outbound connectivity.",
    tags: ["EC2", "Private Subnets", "Application Load Balancer", "NAT Gateway"],
    icon: Cloud
  },
  {
    number: "03",
    name: "RideNow — ServiceNow Ride Booking Application",
    category: "ServiceNow · Application Development",
    description: "Developed a custom ride-booking application using ServiceNow, UI Builder, and JavaScript. Users can enter pickup and destination details, select ride types, and create, view, and manage ride-booking records through dynamic UI pages.",
    tags: ["ServiceNow", "UI Builder", "JavaScript", "Record Management"],
    icon: Workflow
  }
];

const education = [
  { period: "2023 — 2027", degree: "B.Tech · CSE (Artificial Intelligence & Machine Learning)", school: "Mohan Babu University" },
  { period: "2021 — 2023", degree: "Intermediate · 12th", school: "Narayana Junior College", result: "93.5%" },
  { period: "2020 — 2021", degree: "10th Standard", school: "Don Bosco English Medium High School", result: "10 CGPA" }
];

const certifications = [
  "ServiceNow Certified System Administrator (CSA)",
  "ServiceNow Certified Application Developer (CAD)",
  "Python and SQL for Data Science — Scalar"
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navItems = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Education", "#education"], ["Contact", "#contact"]];

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S.</span><span>PORTFOLIO<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Hari Sandeep<br /><span>Annavarapu.</span></h1>
            <h2 className="hero-role">Cloud &amp; ServiceNow Developer <span className="role-divider">/</span> AI &amp; ML Student</h2>
            <p className="hero-description">I’m a B.Tech student focused on cloud infrastructure, ServiceNow application development, and building secure, scalable technology solutions.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="/resume.pdf" download><Download size={16} /> Download resume</a>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
              <span className="social-line" /><span className="hero-location"><MapPin size={14} /> {profile.location}</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Decorative cloud technology illustration">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="visual-glow" />
            <div className="visual-card card-top"><Cloud size={19} /><span>AWS CLOUD</span><b>Infrastructure</b></div>
            <div className="visual-core"><div className="core-inner"><Terminal size={54} strokeWidth={1.3} /><span>BUILD<br />SECURELY</span></div></div>
            <div className="visual-card card-bottom"><ShieldCheck size={19} /><span>SERVICENOW</span><b>Workflow automation</b></div>
            <div className="visual-code code-one">01 / CLOUD</div><div className="visual-code code-two">02 / AUTOMATION</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="01 — ABOUT ME" title="Curious by nature.<br/>Focused on building." />
          <div className="about-grid">
            <div className="about-lead"><p>I’m a Computer Science undergraduate specializing in <strong>Artificial Intelligence and Machine Learning</strong>, with a strong interest in cloud computing and enterprise platforms.</p></div>
            <div className="about-detail"><p>My learning and project experience spans AWS cloud infrastructure, ServiceNow platform administration and application development, Linux, and DevOps tools. I enjoy understanding how systems work together—from secure network design to workflow automation.</p><p>I’m interested in opportunities where I can keep learning, contribute to practical engineering work, and build reliable solutions.</p></div>
          </div>
          <div className="stats-row">
            <div><strong>02</strong><span>AWS infrastructure projects</span></div>
            <div><strong>03</strong><span>Featured projects</span></div>
            <div><strong>02</strong><span>ServiceNow certifications</span></div>
            <div><strong>2027</strong><span>Expected graduation</span></div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap">
            <SectionHeading eyebrow="02 — TOOLKIT" title="Skills &amp; technologies" text="Tools and concepts I’ve worked with through learning and hands-on projects." />
            <div className="skills-grid">
              {skills.map(({ title, icon: Icon, items }, index) => <article className="skill-card" key={title}>
                <div className="skill-card-top"><span className="skill-index">0{index + 1}</span><Icon size={22} /></div>
                <h3>{title}</h3>
                <div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="03 — SELECTED WORK" title="Projects with purpose." text="A selection of cloud infrastructure and platform development work." />
          <div className="projects-list">
            {projects.map(({ number, name, category, description, tags, icon: Icon }) => <article className="project-card" key={number}>
              <div className="project-number">{number}</div>
              <div className="project-content">
                <span className="project-category">{category}</span>
                <h3>{name}</h3>
                <p>{description}</p>
                <div className="tag-list">{tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
              </div>
              <div className="project-icon"><Icon size={29} strokeWidth={1.4} /></div>
            </article>)}
          </div>
        </section>

        <section className="education-section" id="education">
          <div className="section-wrap">
            <SectionHeading eyebrow="04 — LEARNING PATH" title="Education &amp; certifications" />
            <div className="education-grid">
              <div>
                <h3 className="subsection-title"><GraduationCap size={19} /> Education</h3>
                <div className="timeline">
                  {education.map(item => <div className="timeline-item" key={item.period}>
                    <span className="timeline-period">{item.period}</span>
                    <h4>{item.degree}</h4><p>{item.school}</p>{item.result && <span className="result">{item.result}</span>}
                  </div>)}
                </div>
              </div>
              <div className="cert-column">
                <h3 className="subsection-title"><Award size={19} /> Certifications</h3>
                <div className="cert-list">
                  {certifications.map((cert, i) => <div className="cert-item" key={cert}><span>0{i + 1}</span><p>{cert}</p><Award size={18} /></div>)}
                </div>
                <div className="languages-box"><h3><Globe2 size={17} /> Languages</h3><p>Telugu <span>Native</span></p><p>English <span>Upper Intermediate</span></p><p>Hindi <span>Intermediate</span></p><p>Japanese <span>Elementary</span></p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-orb" />
            <span className="eyebrow">05 — GET IN TOUCH</span>
            <h2>Have an opportunity<br/>or an idea in mind?</h2>
            <p>I’d be glad to connect and talk about technology, projects, internships, or opportunities to learn and contribute.</p>
            <a className="button button-primary" href={`mailto:${profile.email}`}>Send me an email <ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-details">
            <a href={`mailto:${profile.email}`}><Mail size={18} /><span><small>EMAIL</small>{profile.email}</span><ExternalLink size={15} /></a>
            <a href={`tel:${profile.phone.replaceAll(" ", "")}`}><Phone size={18} /><span><small>PHONE</small>{profile.phone}</span><ExternalLink size={15} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /><span><small>LINKEDIN</small>Connect with me</span><ExternalLink size={15} /></a>
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /><span><small>GITHUB</small>View my repositories</span><ExternalLink size={15} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">S.</span><span>PORTFOLIO<span className="brand-dot">.</span></span></a>
        <span>Designed &amp; built by {profile.shortName} · © {new Date().getFullYear()}</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
