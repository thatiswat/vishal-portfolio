
const projects = [
  {
    number: "01",
    name: "Nativee",
    type: "AI PRODUCT",
    subtitle: "Multilingual AI communication platform",
    description:
      "A communication platform built around different interaction needs, combining speech recognition, translation and synthesis across web and mobile.",
    contribution:
      "Product workflows · User testing · Technical execution",
    tags: ["AI", "User Research", "Mobile", "Edge Computing"],
    link: "https://www.nativee.in",
  },
  {
    number: "02",
    name: "QuantPay",
    type: "SAAS PLATFORM",
    subtitle: "Integrated business management",
    description:
      "A unified business platform connecting customer management, billing, invoicing, inventory, payments and reporting.",
    contribution:
      "Business analysis · Workflow design · Platform development",
    tags: ["SaaS", "Business Analysis", "SQL", "Workflows"],
    link: "https://www.quantpay.in",
  },
  {
    number: "03",
    name: "Harvest OS",
    type: "BUSINESS OPERATIONS",
    subtitle: "Restaurant operations platform",
    description:
      "A restaurant management platform structured around POS, inventory, supplier and staff management workflows.",
    contribution:
      "Requirements analysis · Process design · Development",
    tags: ["Operations", "Product Design", "PostgreSQL"],
    link: "",
  },
  {
    number: "04",
    name: "QStack",
    type: "AI · EDTECH",
    subtitle: "AI-assisted examination platform",
    description:
      "An examination platform exploring question-paper blueprinting, semantic retrieval and constraint-based validation.",
    contribution:
      "Product architecture · Technical development",
    tags: ["AI", "Education", "Architecture"],
    link: "",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Product Management",
    description:
      "Understanding problems, translating requirements, defining features and structuring product workflows.",
    items: ["Requirements", "User stories", "Prioritisation", "Roadmaps"],
  },
  {
    number: "02",
    title: "Project Management",
    description:
      "Organising execution through structured planning, coordination, milestones and delivery tracking.",
    items: ["Sprint planning", "Milestones", "Risk tracking", "Coordination"],
  },
  {
    number: "03",
    title: "Business Analysis",
    description:
      "Connecting business needs with functional requirements, operational processes and technology solutions.",
    items: ["Process mapping", "Gap analysis", "Documentation", "Workflows"],
  },
  {
    number: "04",
    title: "Technical Understanding",
    description:
      "Working across software systems, APIs, databases and engineering teams to understand implementation.",
    items: ["SQL", "REST APIs", "System workflows", "Software fundamentals"],
  },
];

const library = [
  {
    number: "01",
    title: "Product Documentation",
    description: "PRDs, feature specifications, user stories and acceptance criteria.",
    category: "PRODUCT",
  },
  {
    number: "02",
    title: "Planning & Prioritisation",
    description: "Product roadmaps, prioritisation frameworks and feature planning.",
    category: "PRODUCT",
  },
  {
    number: "03",
    title: "Project Delivery",
    description: "Sprint plans, project timelines, risk registers and release plans.",
    category: "PROJECT",
  },
  {
    number: "04",
    title: "Research & Analytics",
    description: "User research, SQL analysis, product metrics and dashboards.",
    category: "ANALYTICS",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a href="#" className="brand">
          VISHAL<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#projects">Work</a>
          <a href="#capabilities">Expertise</a>
          <a href="#library">Library</a>
          <a href="#about">About</a>
        </div>

        <a href="#contact" className="nav-cta">
          LET'S CONNECT ↗
        </a>
      </nav>

      <section className="hero">
        <div className="hero-inner">
          <div className="hero-kicker">
            <span className="status-dot" />
            PRODUCT · PROJECTS · TECHNOLOGY
          </div>

          <h1>
            Building products.
            <br />
            <span>Structuring possibilities.</span>
          </h1>

          <div className="hero-bottom">
            <p>
              I'm Vishal, an Electronics & Telecommunication Engineering
              undergraduate interested in product management, business
              analysis and technology-driven project execution.
            </p>

            <a href="#projects" className="hero-link">
              EXPLORE SELECTED WORK <span>↘</span>
            </a>
          </div>
        </div>

        <div className="hero-footer">
          <span>BENGALURU, INDIA</span>
          <span>PRODUCT THINKING × ENGINEERING CONTEXT</span>
          <span>ISPEAK.IN</span>
        </div>
      </section>

      <section className="intro-strip">
        <p>
          I enjoy understanding problems, structuring solutions and
          bringing people and technology together to build useful products.
        </p>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-top">
          <div>
            <span className="section-label">01 / SELECTED WORK</span>
            <h2>Projects & products<span>.</span></h2>
          </div>
          <p className="section-note">
            A selection of products and platforms I've contributed to.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-card-top">
                <span>{project.number} / {project.type}</span>
                <span>↗</span>
              </div>

              <div className="project-card-body">
                <h3>{project.name}</h3>
                <h4>{project.subtitle}</h4>
                <p>{project.description}</p>

                <div className="project-contribution">
                  <span>CONTRIBUTION</span>
                  <strong>{project.contribution}</strong>
                </div>

                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    VISIT PRODUCT <span>↗</span>
                  </a>
                ) : (
                  <span className="project-link muted-link">
                    PROJECT OVERVIEW
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="capabilities-section" id="capabilities">
        <div className="section-top">
          <div>
            <span className="section-label">02 / WHAT I BRING</span>
            <h2>Areas of focus<span>.</span></h2>
          </div>
          <p className="section-note">
            Combining product thinking, structured execution and technical context.
          </p>
        </div>

        <div className="capability-list">
          {capabilities.map((item) => (
            <article className="capability" key={item.number}>
              <span className="capability-number">{item.number}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="capability-tags">
                {item.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section library-section" id="library">
        <div className="section-top">
          <div>
            <span className="section-label">03 / PROOF OF WORK</span>
            <h2>Work library<span>.</span></h2>
          </div>
          <p className="section-note">
            The documents, frameworks and analysis behind my work.
          </p>
        </div>

        <div className="library-grid">
          {library.map((item) => (
            <article className="library-card" key={item.number}>
              <span>{item.category} / {item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="library-status">SAMPLES TO BE PUBLISHED</span>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-layout">
          <div>
            <span className="section-label">04 / A LITTLE ABOUT ME</span>
            <h2>
              Engineering
              <br />
              meets <span>product thinking.</span>
            </h2>
          </div>

          <div className="about-content">
            <p>
              I'm pursuing Electronics & Telecommunication Engineering at
              BMS College of Engineering, Bengaluru. My interests lie at
              the intersection of product management, business analysis
              and technical project management.
            </p>

            <p>
              Through projects spanning AI communication, business
              management and operational platforms, I've explored how
              requirements become workflows, how technical systems
              support business needs and how products can be improved
              through user feedback.
            </p>

            <div className="about-details">
              <div>
                <span>EDUCATION</span>
                <strong>B.E. Electronics & Telecommunication</strong>
                <small>BMS College of Engineering · 2022–2027</small>
              </div>

              <div>
                <span>INTERESTS</span>
                <strong>Product · Projects · Business · Technology</strong>
              </div>
            </div>

            <a
              href="https://github.com/thatiswat"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              EXPLORE GITHUB <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <span className="section-label">05 / CONTACT</span>
        <h2>
          Let's build
          <br />
          <span>something meaningful.</span>
        </h2>

        <p>
          Interested in product management and technical project
          management opportunities.
        </p>

        <a
          className="contact-button"
          href="mailto:vishalsrao2004@gmail.com"
        >
          GET IN TOUCH ↗
        </a>

        <div className="contact-socials">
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
          <a href="mailto:vishalsrao2004@gmail.com">EMAIL ↗</a>
        </div>
      </section>

      <footer className="footer">
        <a href="#" className="brand">
          VISHAL<span>.</span>
        </a>
        <span>© VISHAL S · ISPEAK.IN</span>
        <a href="#">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
