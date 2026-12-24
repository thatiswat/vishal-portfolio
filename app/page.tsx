
const projects = [
  {
    number: "01",
    name: "Nativee",
    category: "AI PRODUCT · PRODUCT DEVELOPMENT",
    description:
      "A multilingual AI communication platform designed around different communication needs, with voice-first interactions across web and mobile.",
    role: "Product workflows, user testing and technical execution",
    tags: ["AI Product", "User Research", "Mobile", "Edge Device"],
    link: "https://www.nativee.in",
    label: "Visit product",
  },
  {
    number: "02",
    name: "QuantPay",
    category: "SAAS · BUSINESS MANAGEMENT",
    description:
      "An integrated business management platform bringing customer management, billing, inventory, payments and reporting into one system.",
    role: "Business workflows, requirements and platform development",
    tags: ["SaaS", "Business Analysis", "Workflows", "SQL"],
    link: "https://www.quantpay.in",
    label: "Visit product",
  },
  {
    number: "03",
    name: "Harvest OS",
    category: "BUSINESS OPERATIONS · RESTAURANT TECH",
    description:
      "A restaurant operations platform structured around POS, inventory, supplier and staff management workflows.",
    role: "Requirements analysis and workflow development",
    tags: ["Product Design", "Operations", "PostgreSQL"],
    link: "",
    label: "",
  },
  {
    number: "04",
    name: "QStack",
    category: "AI · EDUCATION TECHNOLOGY",
    description:
      "An AI-assisted examination platform exploring question-paper blueprinting, semantic retrieval and constraint-based validation.",
    role: "Product architecture and technical development",
    tags: ["AI", "Education", "Product Architecture"],
    link: "",
    label: "",
  },
];

const work = [
  {
    title: "Product Requirements",
    description:
      "PRDs, user stories, acceptance criteria and feature specifications.",
    type: "PRODUCT",
  },
  {
    title: "Roadmaps & Prioritisation",
    description:
      "Feature prioritisation, product direction and delivery roadmaps.",
    type: "PRODUCT",
  },
  {
    title: "Project Planning",
    description:
      "Sprint plans, milestones, dependencies and risk registers.",
    type: "PROJECT",
  },
  {
    title: "Analytics & Research",
    description:
      "SQL analysis, product metrics, research and dashboards.",
    type: "ANALYTICS",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#">
          VISHAL<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#library">Library</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-contact">
            Contact ↗
          </a>
        </div>
      </nav>

      <section className="hero">
        <div className="eyebrow">
          <span className="status-dot" />
          PRODUCT & PROJECT MANAGEMENT PORTFOLIO
        </div>

        <h1>
          Turning ideas into
          <br />
          <span>products that work.</span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-description">
            I'm Vishal — an Electronics & Telecommunication Engineering
            undergraduate interested in building products, understanding
            business problems and managing technology-driven execution.
          </p>

          <a href="#work" className="text-link">
            EXPLORE MY WORK ↓
          </a>
        </div>

        <div className="hero-meta">
          <span>BASED IN BENGALURU, INDIA</span>
          <span>PRODUCT THINKING · TECHNICAL EXECUTION</span>
        </div>
      </section>

      <section className="section" id="work">
        <div className="section-heading">
          <div>
            <span className="eyebrow">01 / SELECTED WORK</span>
            <h2>Projects & products.</h2>
          </div>

          <p>
            Selected work across AI, SaaS and business platforms.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.number}>
              <span className="project-number">
                {project.number}
              </span>

              <div className="project-content">
                <span className="eyebrow">
                  {project.category}
                </span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <p className="project-role">
                  <strong>Focus:</strong> {project.role}
                </p>

                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    {project.label} ↗
                  </a>
                )}
              </div>

              <span className="project-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section library-section" id="library">
        <div className="section-heading">
          <div>
            <span className="eyebrow">02 / PROOF OF WORK</span>
            <h2>How I work.</h2>
          </div>

          <p>
            Practical documents and artefacts behind product and
            project execution.
          </p>
        </div>

        <div className="work-grid">
          {work.map((item, index) => (
            <article className="work-card" key={item.title}>
              <span className="eyebrow">
                {item.type} / 0{index + 1}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <span className="coming-soon">
                DOCUMENTS BEING ADDED
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="section about-section" id="about">
        <span className="eyebrow">03 / ABOUT</span>

        <div className="about-grid">
          <h2>
            Product thinking.
            <br />
            Engineering context.
          </h2>

          <div>
            <p>
              I'm pursuing Electronics & Telecommunication Engineering
              at BMS College of Engineering, Bengaluru. My interests sit
              at the intersection of product management, business
              analysis and technical project execution.
            </p>

            <p>
              I enjoy translating requirements into structured
              workflows, collaborating on technology products and
              understanding how products solve real problems.
            </p>

            <div className="about-facts">
              <span>EDUCATION</span>
              <strong>
                B.E. — BMS College of Engineering
              </strong>

              <span>FOCUS AREAS</span>
              <strong>
                Product · Projects · Technology · Analytics
              </strong>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <span className="eyebrow">04 / GET IN TOUCH</span>

        <h2>
          Have a problem
          <br />
          worth solving?
        </h2>

        <p>
          Open to product management and technical project
          management opportunities.
        </p>

        <a
          className="contact-button"
          href="mailto:vishalsrao2004@gmail.com"
        >
          LET'S CONNECT ↗
        </a>

        <div className="social-links">
          <a
            href="https://www.linkedin.com/in/vishal-thatiswat"
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN ↗
          </a>

          <a
            href="https://github.com/thatiswat"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB ↗
          </a>

          <a href="mailto:vishalsrao2004@gmail.com">
            EMAIL ↗
          </a>
        </div>
      </section>

      <footer>
        <a className="brand" href="#">
          VISHAL<span>.</span>
        </a>

        <span>© 2026 VISHAL S · ISPEAK.IN</span>

        <a href="#">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
