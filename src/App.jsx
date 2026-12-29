
import './App.css'

const GITHUB = 'https://github.com/vaniaxdev'
const LINKEDIN = 'https://linkedin.com/in/sylvia-thuku-811097311'
const EMAIL = 'thukusylvi118@gmail.com'

const skillGroups = [
  {
    number: '01',
    title: 'Programming & Development',
    description: 'Building problem-solving skills through practical coding.',
    skills: ['Python', 'JavaScript', 'Django', 'SQLite', 'Git & GitHub'],
  },
  {
    number: '02',
    title: 'Web Technologies',
    description: 'Creating responsive and user-friendly web experiences.',
    skills: ['React', 'HTML & CSS', 'Bootstrap'],
  },
  {
    number: '03',
    title: 'IT Support & Networking',
    description: 'Developing practical IT support and networking knowledge.',
    skills: ['IT Support', 'Networking Fundamentals'],
  },
  {
    number: '04',
    title: 'Cybersecurity',
    description: 'Building a foundation in digital security and safe computing.',
    skills: ['Cybersecurity Fundamentals'],
  },
]

const majilensScreenshots = [
  {
    src: '/images/Majilens HomePage.jpg',
    caption: 'MajiLens Home Page',
  },
  {
    src: '/images/Majilens Admin Dashboard.jpg',
    caption: 'Admin Dashboard',
  },
  {
    src: '/images/Majilens Water-sources Map.jpg',
    caption: 'Water Sources Map',
  },
  {
    src: '/images/Majilens Activity Analytics Graphs.jpg',
    caption: 'Activity Analytics',
  },
]

const majilensFeatures = [
  'Water interruption reporting',
  'Restoration updates',
  '20L water vendor price comparison',
  'Water expenditure calculator',
  'Water-source mapping',
  'Activity analytics dashboard',
]

const codvedaTasks = [
  {
    number: '01',
    title: 'Number Guessing Game',
    description:
      'A number guessing game involving random numbers, user input, conditions and attempt limits.',
  },
  {
    number: '02',
    title: 'Word Counter',
    description:
      'A text-processing program that counts words and explores basic string operations.',
  },
  {
    number: '03',
    title: 'To-Do List Application',
    description:
      'A task management application that stores and manages tasks using JSON.',
  },
  {
    number: '04',
    title: 'Weather Application',
    description:
      'A weather application that retrieves weather information using the Open-Meteo API.',
  },
  {
    number: '05',
    title: 'Django Authentication',
    description:
      'A Django application exploring user registration, login and authentication.',
  },
  {
    number: '06',
    title: 'File Encryption Program',
    description:
      'A file encryption and decryption program using Python and Fernet.',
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
            className="navbar-logo"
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
            <p className="eyebrow">
              <span className="status-dot"></span>
              OPEN TO LEARNING & OPPORTUNITIES
            </p>

            <h1>
              Hello, I'm <span>Sylvia Thuku.</span>
            </h1>

            <h2>IT Student & Aspiring Software Developer</h2>

            <p className="hero-description">
              I am an Information Technology student passionate about
              software development, programming, IT support and
              cybersecurity. I enjoy learning through practical projects
              and turning ideas into useful digital solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore my work
              </a>

              <a href="#contact" className="secondary-button">
                Get in touch
              </a>

              <a
                href="/documents/Sylvia_Thuku_CV.pdf"
                download="Sylvia_Thuku_CV.pdf"
                className="secondary-button"
              >
                Download CV ↓
              </a>
            </div>

            <div className="social-links">
              <a href={GITHUB} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>

              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
              <img
                src="/images/Sylvia-profile.jpeg"
                alt="Sylvia Thuku"
              />
            </div>

            <div className="portrait-caption">
              <p>Learning. Building. Growing.</p>
            </div>

            <div className="portrait-decoration"></div>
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
          <p className="eyebrow">A LITTLE ABOUT MY JOURNEY</p>
          <h2>Curious by nature. Driven by growth.</h2>

          <p>
            I am an Information Technology student at Karatina University
            with a growing passion for software development and the role
            technology plays in solving real-world problems.
          </p>

          <p>
            My learning journey combines university studies, professional
            training and hands-on projects. I enjoy exploring programming,
            building web applications and strengthening my technical skills
            through practical experience.
          </p>

          <p>
            Beyond development, I am building my foundation in IT support,
            networking and cybersecurity. I am particularly interested in
            opportunities that allow me to learn, contribute and grow
            alongside other people in technology.
          </p>

          <p>
            My goal is to keep building meaningful solutions, become a
            well-rounded technology professional and use my skills to
            make a positive impact.
          </p>

          <div className="about-highlights">
            <div className="about-highlight">
              <span>01</span>
              <h3>Learn</h3>
              <p>Continuously developing my technical knowledge.</p>
            </div>

            <div className="about-highlight">
              <span>02</span>
              <h3>Build</h3>
              <p>Turning ideas into practical digital projects.</p>
            </div>

            <div className="about-highlight">
              <span>03</span>
              <h3>Grow</h3>
              <p>Seeking experiences that challenge and inspire me.</p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <p className="eyebrow">WHAT I'M LEARNING</p>
          <h2>Skills & Technologies</h2>

          <p>
            Technologies and areas I have been exploring through my studies,
            professional training and practical projects.
          </p>

          <div className="skill-groups">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.number}>
                <div className="skill-group-heading">
                  <span className="skill-number">{group.number}</span>

                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>

                <div className="skills-grid">
                  {group.skills.map((skill) => (
                    <span className="skill-card" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <p className="eyebrow">SELECTED WORK</p>
          <h2>Projects</h2>

          <p>
            A collection of practical projects reflecting my learning
            journey, problem-solving approach and growing experience
            in technology.
          </p>

          {/* MAJILENS */}
          <article className="project-card featured-project">
            <div className="project-heading">
              <div>
                <p className="eyebrow">FEATURED PROJECT · 01</p>
                <h3>MajiLens</h3>
              </div>

              <span className="project-type">Web Application</span>
            </div>

            <div className="project-overview">
              <div>
                <h4>The idea</h4>
                <p>
                  MajiLens is a community-focused water information platform
                  developed to make it easier for people to access and share
                  information about local water services.
                </p>

                <p>
                  It addresses challenges around water interruptions,
                  restoration updates and differences in water vendor prices.
                  It also helps users estimate their water expenditure.
                </p>
              </div>

              <div className="project-role">
                <span className="project-mini-label">MY CONTRIBUTION</span>
                <p>
                  I developed the application and worked on its core features,
                  user roles, data handling, visual analytics and integration
                  of different tools to create a practical community-focused
                  solution.
                </p>
              </div>
            </div>

            <div className="project-details-grid">
              <div className="project-detail">
                <span className="detail-number">01</span>
                <h4>Water Reports</h4>
                <p>
                  Allows residents to report water interruptions and
                  follow restoration information.
                </p>
              </div>

              <div className="project-detail">
                <span className="detail-number">02</span>
                <h4>Vendor Comparison</h4>
                <p>
                  Helps users view and compare the prices of 20-litre
                  water containers from different vendors.
                </p>
              </div>

              <div className="project-detail">
                <span className="detail-number">03</span>
                <h4>Expenditure Calculator</h4>
                <p>
                  Helps users estimate their water expenditure based
                  on their usage and costs.
                </p>
              </div>

              <div className="project-detail">
                <span className="detail-number">04</span>
                <h4>Maps & Analytics</h4>
                <p>
                  Includes a water-source map and activity analytics
                  for viewing platform information.
                </p>
              </div>
            </div>

            <div className="project-features">
              <h4>Key features</h4>

              <div className="feature-list">
                {majilensFeatures.map((feature) => (
                  <span className="feature-item" key={feature}>
                    <span className="feature-check">✓</span>
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-technologies">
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
                  'M-Pesa Daraja API',
                ].map((technology) => (
                  <span className="tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <p className="project-note">
                M-Pesa integration was explored using the Daraja sandbox
                environment.
              </p>
            </div>

            <div className="project-gallery">
              <div className="gallery-heading">
                <div>
                  <p className="eyebrow">A CLOSER LOOK</p>
                  <h4>Project screenshots</h4>
                </div>

                <span>04 IMAGES</span>
              </div>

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
            </div>

            <div className="project-footer">
              <div>
                <span className="project-mini-label">EXPLORE THE CODE</span>
                <p>View the project repository and its development work.</p>
              </div>

              <a
                href={`${GITHUB}/Majilens`}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub ↗
              </a>
            </div>
          </article>

          {/* CODVEDA */}
          <article className="project-card codveda-project">
            <div className="project-heading">
              <div>
                <p className="eyebrow">PYTHON DEVELOPMENT · 02</p>
                <h3>CodVeda Python Internship</h3>
              </div>

              <span className="project-type">Internship Projects</span>
            </div>

            <p>
              A collection of practical programming tasks completed during
              my CodVeda Python Development Internship. The experience
              helped me apply Python concepts, explore application
              development and strengthen my problem-solving skills.
            </p>

            <div className="project-contribution">
              <h4>What I worked on</h4>

              <div className="codveda-task-grid">
                {codvedaTasks.map((task) => (
                  <div className="codveda-task" key={task.number}>
                    <span>{task.number}</span>
                    <h4>{task.title}</h4>
                    <p>{task.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="project-technologies">
              <h4>Technologies & concepts</h4>

              <div className="tag-list">
                {[
                  'Python',
                  'Django',
                  'JSON',
                  'Requests',
                  'Open-Meteo API',
                  'Fernet Encryption',
                  'Problem Solving',
                ].map((technology) => (
                  <span className="tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-footer">
              <div>
                <span className="project-mini-label">MORE ON GITHUB</span>
                <p>Explore my programming work and learning projects.</p>
              </div>

              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Explore GitHub ↗
              </a>
            </div>
          </article>
        </section>

        {/* EDUCATION */}
        <section className="section education-section" id="education">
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
              <h3>CodVeda – Python Development Internship</h3>
              <p>Completed practical projects across three levels.</p>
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
            I am open to internships, attachment opportunities,
            collaborations and connecting with people in technology.
          </p>

          <form
            className="contact-form"
            action="https://formspree.io/f/mjyrljql"
            method="POST"
          >
            <div className="form-row">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your email address"
                required
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
            />

            <textarea
              name="message"
              placeholder="Write your message..."
              rows="6"
              required
            ></textarea>

            <button type="submit" className="primary-button">
              Send message ↗
            </button>
          </form>

          <div className="contact-links">
            <a href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
            </a>

            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn
            </a>

            <a href={`mailto:${EMAIL}`}>
              Email
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <img
          src="/sylvialogo.svg"
          alt="Sylvia Thuku"
          className="footer-logo"
        />

        <p>
          © {new Date().getFullYear()} Sylvia Thuku. All rights reserved.
        </p>
      </footer>

    </div>
  )
}

export default App
