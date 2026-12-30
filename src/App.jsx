
import Skills from "./components/Skills";
import "./components/Skills.css";

import Leadership from "./components/Leadership";
import "./components/Leadership.css";

import Projects from "./components/Projects";
import "./components/Projects.css";

import Contact from "./components/Contact";
import "./components/Contact.css";

import Footer from "./components/Footer";
import "./components/Footer.css";

import "./App.css";
import SwapnilAI from "./components/SwapnilAI";
function App() {
  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          SA<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#leadership">Leadership</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </nav>

      {/* Hero Section */}
      <main id="home" className="hero">
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>

        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            OPEN TO OPPORTUNITIES
          </div>

          <p className="intro">HELLO, I'M</p>

          <h1>
            Swapnil
            <br />
            <span>Adlinge.</span>
          </h1>

          <h2>
            Computer Science Student
            <br />
            & <span className="gradient-text">Developer.</span>
          </h2>

          <p className="description">
            Passionate about developing practical solutions,
            exploring emerging technologies, and building
            intelligent digital experiences through software
            development and innovation.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>

            <a href="#contact" className="secondary-button">
              Let's Connect
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/swapnil395"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/in/swapnil-adlinge"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Professional Profile Photo */}
        <div className="hero-visual">
          <div className="profile-glow"></div>

          {/* Decorative Orbit Rings */}
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          {/* Profile Image */}
          <div className="profile-image-wrapper">
            <img
              src="/images/profile-photo.png"
              alt="Swapnil Adlinge - Computer Science Student and Developer"
              className="profile-photo"
              loading="eager"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                console.error(
                  "Profile photo not found. Check public/images/profile-photo.png"
                );
              }}
            />
          </div>

          {/* Floating Information Cards */}
          <div className="floating-card card-top">
            <span>⚡</span> Building the Future
          </div>

          <div className="floating-card card-bottom">
            <span>💻</span> Code. Create. Innovate.
          </div>

          {/* Profile Label */}
          <div className="profile-label">
            <span className="status-dot"></span>
            COMPUTER SCIENCE STUDENT
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          SCROLL TO EXPLORE ↓
        </div>
      </main>

      {/* About Me Section */}
      <section id="about" className="about-section">
        <div className="section-heading">
          <span className="section-number">01 / ABOUT ME</span>

          <h2>
            Get to know <span className="gradient-text">me better.</span>
          </h2>

          <p>
            A little about my journey, interests and what drives me.
          </p>
        </div>

        <div className="about-container">
          {/* Introduction */}
          <div className="about-content">
            <div className="about-tag">
              <span className="status-dot"></span>
              WHO I AM
            </div>

            <h3>
              Curious mind.
              <br />
              <span className="gradient-text">Creative builder.</span>
            </h3>

            <p>
              I'm Swapnil Adlinge, a Computer Science Engineering
              student at Pimpri Chinchwad University, Pune,
              passionate about technology and problem-solving.
            </p>

            <p>
              I enjoy exploring Artificial Intelligence, full-stack
              development and emerging technologies while building
              practical solutions that address real-world problems.
            </p>

            <p>
              Beyond coding, I actively participate in university
              activities and leadership initiatives, where I've
              developed experience in teamwork, coordination,
              communication and event management.
            </p>

            <div className="about-interests">
              <span>My Interests</span>

              <div className="interest-tags">
                <span>Artificial Intelligence</span>
                <span>Full-Stack Development</span>
                <span>Problem Solving</span>
                <span>Emerging Technologies</span>
              </div>
            </div>
          </div>

          {/* Profile Highlights */}
          <div className="about-details">
            {/* Education */}
            <div className="about-card education-card">
              <div className="about-card-icon">🎓</div>

              <div>
                <span className="card-label">EDUCATION</span>

                <h4>B.Tech – Computer Science Engineering</h4>

                <p>Pimpri Chinchwad University, Pune</p>

                <div className="education-meta">
                  <span>2024 – 2028</span>
                  <span className="cgpa-badge">CGPA: 9.32</span>
                </div>
              </div>
            </div>

            {/* Technical Focus */}
            <div className="about-card">
              <div className="about-card-icon">💻</div>

              <div>
                <span className="card-label">TECHNICAL FOCUS</span>

                <h4>Building with Technology</h4>

                <p>
                  Python, C, C++, JavaScript, HTML, CSS, Node.js,
                  SQL, AI/LLM APIs and Google Cloud.
                </p>
              </div>
            </div>

            {/* Leadership Overview */}
            <div className="about-card">
              <div className="about-card-icon">🚀</div>

              <div>
                <span className="card-label">
                  LEADERSHIP & ACTIVITIES
                </span>

                <h4>Beyond the Classroom</h4>

                <ul className="leadership-list">
                  <li>Operation Director – TEDxPCU 2026</li>
                  <li>Organiser – GDG on Campus, PCU, Pune</li>
                  <li>Managing Director – Tech-neon, Techfest, PCU</li>
                  <li>Technical Lead – IM3 Conference 2026</li>
                  <li>Event Co-Lead – ANANTAM 2027</li>
                  <li>Vice President – University Clubs</li>
                  <li>Core Committee – ANANTAM 2026</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Highlights */}
        <div className="about-bottom">
          <div className="about-highlight">
            <span className="highlight-number">9.32</span>
            <span>Academic CGPA</span>
          </div>

          <div className="about-highlight">
            <span className="highlight-number">2028</span>
            <span>Expected Graduation</span>
          </div>

          <div className="about-highlight">
            <span className="highlight-number">∞</span>
            <span>Learning & Growing</span>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <Skills />

      {/* Leadership & Experience Section */}
      <Leadership />

      {/* Projects Section */}
      <Projects />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Swapnil AI Assistant */}
      <SwapnilAI />
    </div>
  );
}

export default App;
