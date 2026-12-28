
import './App.css'

const GITHUB = 'https://github.com/vaniaxdev'
const LINKEDIN = 'https://linkedin.com/in/sylvia-thuku-811097311'
const EMAIL = 'thukusylvi118@gmail.com'

const skills = [
  'Python',
  'JavaScript',
  'React',
  'HTML & CSS',
  'Django',
  'SQLite',
  'Git & GitHub',
  'IT Support',
  'Networking Fundamentals',
  'Cybersecurity Fundamentals',
]

const majilensScreenshots = [
  {
    src: '/images/Majilens HomePage.jpg',
    caption: 'Majilens Home Page',
  },
  {
    src: '/images/Majilens Admin Dashboard.jpg',
    caption: 'Majilens Admin Dashboard',
  },
  {
    src: '/images/Majilens Water-sources Map.jpg',
    caption: 'Water Sources Map',
  },
  {
    src: '/images/Majilens Activity Analytics Graphs.jpg',
    caption: 'Activity Analytics Graphs',
  },
]

function App() {
  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo">
          <img
            src="/sylvialogo.svg"
            alt="Sylvia Thuku"
            style={{ height: '48px', width: 'auto', objectFit: 'contain' }}
          />
        </a>

        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>

        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">INFORMATION TECHNOLOGY STUDENT</p>

            <h1>
              Hello, I'm <span>Sylvia Thuku.</span>
            </h1>

            <h2>
              Building my journey in technology, one project at a time.
            </h2>

            <p>
              I am an Information Technology student interested in software
              development, programming, IT support and cybersecurity.
              I enjoy learning through practical projects and turning ideas
              into useful digital solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore my work
              </a>

              <a href="#contact" className="secondary-button">
                Get in touch
              </a>
            </div>

            <div className="social-links">
              <a href={GITHUB} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="intro-strip">
          <p>
            Curious mind. Continuous learner. Aspiring technology professional.
          </p>
        </section>

        {/* ABOUT */}
        <section className="section" id="about">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>About Me</h2>

          <p>
            I am currently pursuing a Bachelor of Science in Information
            Technology at Karatina University. My current focus is on
            strengthening my programming and software development skills
            through coursework, independent learning and hands-on projects.
          </p>

          <p>
            I am also interested in IT support and cybersecurity, and I
            continue to build my understanding of how technology can solve
            everyday problems.
          </p>

          <p>
            I believe in learning by doing, staying curious and improving
            through every experience.
          </p>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <p className="eyebrow">WHAT I'M LEARNING</p>
          <h2>Skills & Technologies</h2>

          <p>
            Technologies and areas I have been exploring through my studies
            and practical learning.
          </p>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <p className="eyebrow">SELECTED WORK</p>
          <h2>Projects</h2>

          <p>
            A selection of projects that reflect my practical learning and
            growing experience in technology.
          </p>

          <div className="project-card">
            <div className="project-heading">
              <div>
                <p className="eyebrow">FEATURED PROJECT</p>
                <h3>Majilens</h3>
              </div>

              <span className="project-type">Web Application</span>
            </div>

            <p>
              Majilens is a community-focused water information platform
              developed to help users report water interruptions, follow
              restoration updates and compare water vendor prices.
            </p>

            <p>
              The platform also includes a water expenditure calculator,
              activity analytics and a map for viewing water sources.
            </p>

            <h4>Technologies used</h4>
            <div className="tag-list">
              {[
                'Python',
                'Django',
                'JavaScript',
                'SQLite',
                'Bootstrap',
                'Chart.js',
                'Leaflet',
                'M-Pesa Daraja',
              ].map((technology) => (
                <span className="tag" key={technology}>
                  {technology}
                </span>
              ))}
            </div>

            <h4>Project screenshots</h4>

            <div className="screenshot-grid">
              {majilensScreenshots.map((screenshot) => (
                <a
                  className="screenshot-item"
                  href={screenshot.src}
                  target="_blank"
                  rel="noreferrer"
                  key={screenshot.src}
                >
                  <img
                    src={screenshot.src}
                    alt={screenshot.caption}
                    loading="lazy"
                  />
                  <span>{screenshot.caption}</span>
                </a>
              ))}
            </div>

            <a
              href={`${GITHUB}/Majilens`}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View project on GitHub →
            </a>
          </div>

          {/* CODVEDA PROJECTS */}
          <div className="project-card">
            <p className="eyebrow">PYTHON PROJECTS</p>
            <h3>CodVeda Python Projects</h3>

            <p>
              A collection of Python programming projects completed and
              submitted as part of my practical learning experience.
              These projects strengthened my understanding of programming
              logic, problem-solving and Python development.
            </p>

            <h4>Projects completed</h4>
            <ul>
              <li>Number Guessing Game</li>
              <li>Word Counter</li>
              <li>To-Do List Application</li>
              <li>File Encryption Program</li>
            </ul>

            <div className="tag-list">
              <span className="tag">Python</span>
              <span className="tag">Problem Solving</span>
              <span className="tag">Programming Logic</span>
            </div>

            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              Explore my GitHub →
            </a>
          </div>
        </section>

        {/* EDUCATION AND PROFESSIONAL DEVELOPMENT */}
        <section className="section" id="education">
          <p className="eyebrow">MY LEARNING JOURNEY</p>
          <h2>Education & Professional Development</h2>

          <div className="education-list">

            <div className="education-item">
              <p className="eyebrow">UNIVERSITY EDUCATION</p>
              <h3>Bachelor of Science in Information Technology</h3>
              <p>Karatina University</p>
              <p>Expected completion: April 2028</p>
            </div>

            <div className="education-item">
              <p className="eyebrow">WEB DEVELOPMENT TRAINING</p>
              <h3>eMobilis – Web Development Training</h3>
              <p>Cohort 6</p>
              <p>
                Practical learning in HTML, CSS, JavaScript, React,
                Python, Django and M-Pesa API integration.
              </p>
            </div>

            <div className="education-item">
              <p className="eyebrow">PYTHON PROGRAMMING</p>
              <h3>CodVeda – Python Programming Projects</h3>
              <p>Completed and submitted practical projects.</p>
              <p>
                Hands-on experience with Python programming,
                problem-solving and application development.
              </p>
            </div>

            <div className="education-item">
              <p className="eyebrow">PROFESSIONAL CERTIFICATION</p>
              <h3>Google IT Support Professional Certificate</h3>
              <p>Google · Coursera</p>
              <p>Completed September 2026</p>
            </div>

            <div className="education-item">
              <p className="eyebrow">NETWORKING</p>
              <h3>Cisco Networking Essentials</h3>
              <p>Cisco</p>
              <p>Completed</p>
            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2>Have an opportunity or a project in mind?</h2>

          <p>
            I am open to learning opportunities, internships, collaborations
            and connecting with people in technology.
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="primary-button"
          >
            Email me
          </a>

          <div className="contact-links">
            <a href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
            </a>

            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn
            </a>

            <a href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <img
          src="/sylvialogo.svg"
          alt="Sylvia Thuku"
          style={{ height: '40px', width: 'auto', objectFit: 'contain' }}
        />

        <p>© {new Date().getFullYear()} Sylvia Thuku. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App
