
import "./App.css";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Python",
  "SQL",
];

const projects = [
  {
    number: "01",
    title: "Musical Instruments Store",
    description:
      "An e-commerce website for browsing and shopping musical instruments.",
    tech: "React, JavaScript, NodeJS, Express, MongoDB",
  },
  {
    number: "02",
    title: "Chat Application",
    description:
      "A Java application to add, display and search student records.",
    tech: "Java, JavaScript, React, NodeJS, Express, MongoDB",
  },
  {
    number: "03",
    title: "Personal Portfolio",
    description:
      "A personal website to showcase my skills, education and projects.",
    tech: "React, CSS, JavaScript",
  },
];

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
        Shravani<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </header>

      <main>

        {/* HOME SECTION */}
        <section className="hero" id="home">

          <div className="hero-left">
            <div className="photo-area">

              <div className="photo-ring">
                <img
                  src="/profile.jpg"
                  alt="Miss Shravani profile"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="photo-placeholder">SP</div>
              </div>

              <div className="floating-badge badge-sports">
                🏆 <span>Sports</span>
              </div>

              <div className="floating-badge badge-speaking">
                🎤 <span>Speaking</span>
              </div>

              <div className="floating-badge badge-communication">
                💬 <span>Confidence</span>
              </div>

              <div className="floating-badge badge-medals">
                🥇 <span>Medals</span>
              </div>

            </div>
          </div>

          <div className="hero-content">

            <p className="small-heading">
              WELCOME TO MY PORTFOLIO
            </p>

            <h1>
              Hello, I'm <span>Miss Shravani</span>
            </h1>

            <h2>
              MCA Student <span>|</span> Aspiring Python Developer
            </h2>

            <p className="hero-description">
              I am passionate about technology, creativity and learning new
              things. I enjoy building websites and turning ideas into
              meaningful digital experiences.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>

            <div className="hero-note">
              <span>✦</span> Learning today, creating tomorrow.
            </div>

          </div>
        </section>

        {/* QUICK CARDS */}
        <section className="quick-cards">

          <div className="quick-card">
            <span className="card-icon">⌘</span>
            <h3>Web Development</h3>
            <p>Developed 3 Projects</p>
          </div>

          <div className="quick-card">
            <span className="card-icon">🎓</span>
            <h3>My Education</h3>
            <p>Graduation completed in B.Sc. Computer Science.</p>
            <p>Currently pursuing MCA First Year.</p>
          </div>

          <div className="quick-card">
            <span className="card-icon">✦</span>
            <h3>Creativity</h3>
            <p>Exploring ideas and learning new skills.</p>
          </div>

        </section>

        {/* ABOUT SECTION */}
        <section className="section" id="about">

          <p className="section-label">
            GET TO KNOW ME
          </p>

          <h2 className="section-title">
            About <span>Me</span>
          </h2>

          <p className="section-description">
            I am an MCA student with an interest in web development and
            programming. I like learning new technologies, improving my
            technical skills and working on practical projects.
          </p>

          <div className="about-details">

            <div>
              <strong>Name</strong>
              <span>Shravani Patil</span>
            </div>

            <div>
              <strong>Education</strong>
              <span>MCA – First Year</span>
            </div>

            <div>
              <strong>College</strong>
              <span>Late Bhausaheb Hirey College</span>
            </div>

            <div>
              <strong>Interest</strong>
              <span>Web Development & Technology</span>
            </div>

            <div>
              <strong>My Achievements</strong>
              <span>
                Intercollege Rifle Shooting 2nd Rank,
                Ball Badminton Player
              </span>
            </div>

          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section" id="skills">

          <p className="section-label">
            WHAT I KNOW
          </p>

          <h2 className="section-title">
            My <span>Skills</span>
          </h2>

          <div className="skills-grid">

            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                <span>✦</span> {skill}
              </div>
            ))}

          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section" id="projects">

          <p className="section-label">
            MY WORK
          </p>

          <h2 className="section-title">
            My <span>Projects</span>
          </h2>

          <div className="projects-grid">

            {projects.map((project) => (
              <div className="project-card" key={project.number}>

                <span className="project-number">
                  {project.number}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech}
                </div>

              </div>
            ))}

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="section contact-section" id="contact">

          <p className="section-label">
            LET'S CONNECT
          </p>

          <h2 className="section-title">
            Get In <span>Touch</span>
          </h2>

          <p className="section-description">
            Have a project idea or want to connect?
            Feel free to contact me.
          </p>

        <div className="contact-info">
            <p>📧 Email: shrau2004p@gmail.com</p>
            <p>📞 Mobile: +91 9021374478</p>
        </div>

          <div
            className="hero-buttons"
            style={{ justifyContent: "center" }}
          >
            <a
              className="primary-button"
              href="mailto:shrau2004p@gmail.com"
            >
              Send Me an Email ↗
            </a>
          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Miss Shravani. Designed with passion.</p>
      </footer>

    </div>
  );
}

export default App;
