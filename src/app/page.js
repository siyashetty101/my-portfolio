"use client";

import { useState } from "react";
import {
  Mail,
  ArrowUpRight,
  Moon,
  Sun,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  Award,
  Github,
  Linkedin,
} from "lucide-react";


export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

const projects = [
  {
    title: "Dose Guard",
    description:
      "A smart medicine reminder and monitoring system using ESP32, load cells, HX711 and RTC to track medicine removal and provide timely reminders.",
    tech: ["IoT", "ESP32", "Sensors"],
  },
  {
    title: "Cache Performance Analyzer",
    description:
      "A cache simulation project that analyses cache mapping techniques, hit and miss ratios, and Average Memory Access Time.",
    tech: ["Python", "NumPy", "Matplotlib"],
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A responsive personal portfolio website developed to showcase my technical skills, academic projects and achievements.",
    tech: ["Next.js", "React", "CSS"],
  },
];

  const skills = [
    "C",
    "Java",
    "Python",
    "JavaScript",
    "HTML",
    "CSS",
    "React",
    "Next.js",
    "Git",
    "GitHub",
  ];

  return (
    <main className={darkMode ? "portfolio dark" : "portfolio"}>
      <nav className="navbar">
        <a href="#home" className="logo">
          Siya<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </div>

        <button
          className="theme-button"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </nav>


{/* HOME SECTION */}

<section id="home" className="hero">

  <div className="hero-content">

    <p className="welcome">
      HELLO, WELCOME TO MY PORTFOLIO
    </p>

    <h1>
      Hi, I'm <span>Siya S Shetty</span>
    </h1>

    <h2>Information Science Engineering Student</h2>

    <p className="hero-description">
      Passionate about technology, programming and creating
      meaningful digital experiences. I enjoy learning new
      technologies and building projects that solve real-world
      problems.
    </p>

<div className="hero-buttons">

  <a href="#projects" className="primary-button">
    Explore My Work <ArrowUpRight size={18} />
  </a>

  <a href="#contact" className="secondary-button">
    Contact Me
  </a>

  <a
    href="/Siya_S_Shetty_Resume.pdf"
    download
    className="secondary-button"
  >
    Download Resume ↓
  </a>

</div>

    <div className="social-links">

      <a href="https://github.com/siyashetty101" target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.82 1.1.82 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z"/>
        </svg>
      </a>

      <a href="https://www.linkedin.com/in/siya-shetty-136930385/" target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M20.45 2H3.55C2.69 2 2 2.67 2 3.5v17c0 .83.69 1.5 1.55 1.5h16.9c.86 0 1.55-.67 1.55-1.5v-17c0-.83-.69-1.5-1.55-1.5ZM8 19H5V9h3v10ZM6.5 7.7A1.75 1.75 0 1 1 6.5 4.2a1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.87c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.27-1.87 2.57V19h-3V9h2.88v1.37h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.61 2 3.61 4.6V19Z"/>
        </svg>
      </a>

      <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=siyashetty101@gmail.com"
  target="_blank"
  rel="noreferrer"
>
  <Mail size={22} />
</a>

    </div>

  </div>

  <div className="hero-image">

    <img
      src="/images/profile.jpeg"
      alt="Siya S Shetty"
      className="profile-photo"
    />

    <div className="floating-tag">
      Aspiring Developer ✨
    </div>

  </div>

</section>


      {/* ABOUT SECTION */}

      <section id="about" className="section">
        <p className="section-label">GET TO KNOW ME</p>
        <h2 className="section-title">About Me</h2>

        <div className="about-content">
          <div>
            <h3>A little about myself</h3>

            <p>
              I'm Siya S Shetty, an Information Science Engineering
              student at Sahyadri College of Engineering and Management.
              I am interested in programming, web development and
              exploring emerging technologies.
            </p>

            <p>
              I believe in continuous learning and enjoy transforming
              ideas into practical projects while improving my
              technical and problem-solving skills.
            </p>
          </div>

          <div className="about-cards">
            <div className="info-card">
              <GraduationCap />
              <h3>Education</h3>
              <p>Information Science Engineering</p>
            </div>

            <div className="info-card">
              <Code2 />
              <h3>Interests</h3>
              <p>Web Development & Programming</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}

<section id="skills" className="section alternate">
  <p className="section-label">WHAT I KNOW</p>
  <h2 className="section-title">My Technical Skills</h2>

  <p className="section-description">
    Technologies and tools I use and continuously learn.
  </p>

  <div className="skills-grid">

    <div className="skills-category">
      <Code2 size={30} />
      <h3>Programming Languages</h3>
      <div className="skills-list">
        <span>C</span>
        <span>Java</span>
        <span>Python</span>
        <span>JavaScript</span>
      </div>
    </div>

    <div className="skills-category">
      <Code2 size={30} />
      <h3>Web Development</h3>
      <div className="skills-list">
        <span>HTML</span>
        <span>CSS</span>
        <span>React</span>
        <span>Next.js</span>
      </div>
    </div>

    <div className="skills-category">
      <BriefcaseBusiness size={30} />
      <h3>Development Tools</h3>
      <div className="skills-list">
        <span>VS Code</span>
        <span>Git</span>
        <span>GitHub</span>
      </div>
    </div>

    <div className="skills-category">
      <Award size={30} />
      <h3>Other Skills</h3>
      <div className="skills-list">
        <span>Problem Solving</span>
        <span>IoT</span>
        <span>Teamwork</span>
      </div>
    </div>

  </div>
</section>

      {/* PROJECTS SECTION */}

<section id="projects" className="section">
  <p className="section-label">WHAT I'VE BUILT</p>

  <h2 className="section-title">My Projects</h2>

  <p className="section-description">
    A collection of projects I've developed while exploring
    technology and improving my programming skills.
  </p>

  <div className="projects-container">

    <div className="project-card">
      <div className="project-icon">
        <Code2 size={30} />
      </div>

      <p className="project-number">01 / IoT PROJECT</p>

      <h3>Dose Guard</h3>

      <p>
        A smart medicine reminder and monitoring system
        that uses ESP32, load cells, HX711 and RTC to
        monitor medicine removal and provide timely reminders.
      </p>

      <div className="project-tech">
        <span>ESP32</span>
        <span>IoT</span>
        <span>HX711</span>
        <span>RTC</span>
      </div>

      <span className="project-status">
        Academic Project
      </span>
    </div>


    <div className="project-card">
      <div className="project-icon">
        <Code2 size={30} />
      </div>

      <p className="project-number">02 / PYTHON PROJECT</p>

      <h3>Cache Performance Analyzer</h3>

      <p>
        A cache simulation project that analyses different
        cache mapping techniques, hit and miss ratios,
        and Average Memory Access Time.
      </p>

      <div className="project-tech">
        <span>Python</span>
        <span>NumPy</span>
        <span>Matplotlib</span>
      </div>

      <span className="project-status">
        Academic Project
      </span>
    </div>


    <div className="project-card">
      <div className="project-icon">
        <Code2 size={30} />
      </div>

      <p className="project-number">03 / WEB DEVELOPMENT</p>

      <h3>Personal Portfolio Website</h3>

      <p>
        A responsive personal portfolio website built
        to showcase my profile, technical skills,
        academic projects and achievements.
      </p>

      <div className="project-tech">
        <span>Next.js</span>
        <span>React</span>
        <span>CSS</span>
      </div>

      <span className="project-status">
        In Progress
      </span>
    </div>

  </div>
</section>

      {/* EXPERIENCE SECTION */}

      <section id="experience" className="section alternate">
        <p className="section-label">MY JOURNEY</p>
        <h2 className="section-title">Experience & Activities</h2>

        <div className="journey-card">
          <BriefcaseBusiness size={30} />

          <div>
            <h3>Student Developer</h3>
            <p>
              Exploring programming, developing academic projects
              and gaining practical experience through hands-on learning.
            </p>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS SECTION */}

      <section id="achievements" className="section">
        <p className="section-label">MILESTONES</p>
        <h2 className="section-title">Achievements</h2>

        <div className="achievement-card">
          <Award size={35} />

          <div>
            <h3>Academic Achievements</h3>
            <p>
              Continuously working towards academic excellence
              and improving technical knowledge.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}

{/* CONTACT SECTION */}

<section id="contact" className="section contact-section">

  <p className="section-label">LET'S CONNECT</p>

  <h2 className="section-title">Get In Touch</h2>

  <p>
    Have a question, project idea or opportunity?
    I'd love to hear from you!
  </p>

  <form
    className="contact-form"
    onSubmit={(e) => {
      e.preventDefault();

      const formData = new FormData(e.target);

      const name = formData.get("name");
      const email = formData.get("email");
      const subject = formData.get("subject");
      const message = formData.get("message");

      const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=siyashetty101@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(
  `Name: ${name}\nEmail: ${email}\n\n${message}`
)}`;

window.open(gmailLink, "_blank");
    

      
    }}
  >

    <input
      type="text"
      name="name"
      placeholder="Your Name"
      required
    />

    <input
      type="email"
      name="email"
      placeholder="Your Email"
      required
    />

    <input
      type="text"
      name="subject"
      placeholder="Subject"
      required
    />

    <textarea
      name="message"
      placeholder="Your Message"
      rows="6"
      required
    />

    <button type="submit" className="primary-button">
      Send Message <Mail size={18} />
    </button>

  </form>

</section>

      {/* FOOTER */}

{/* FOOTER */}

<footer className="footer">
  <p>© 2026 Siya S Shetty. All Rights Reserved.</p>

  <a href="#home">Back to Top ↑</a>
</footer>
</main>
);
}