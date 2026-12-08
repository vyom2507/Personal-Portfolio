
"use client";

import { useEffect, useState } from "react";

type Section =
  | "overview"
  | "experience"
  | "projects"
  | "skills"
  | "education"
  | "about"
  | "contact";

type Theme = "dark" | "light";

const navigation: { id: Section; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const links = {
  github: "https://github.com/vyom2507",
  linkedin: "https://www.linkedin.com/in/vyom-limbachiya/",
  email: "vyomlimbachiya03@gmail.com",
  resume: "/SE_Vyom_Limbachiya_Resume.pdf",
};

const projects = [
  {
    number: "01",
    type: "Web Application",
    title: "International Students Dashboard",
    description:
      "A responsive platform that gives international students one place to access onboarding checklists, academic resources, and task tracking.",
    technologies: ["Next.js", "React", "REST APIs", "AWS"],
    details: [
      "Created reusable React components for desktop, tablet, and mobile.",
      "Added API-driven resource access and progress tracking.",
      "Deployed the application on AWS.",
    ],
  },
  {
    number: "02",
    type: "Full-Stack Application",
    title: "Fit Flow",
    description:
      "A gym management system that simplifies member onboarding, authentication, and membership-history management.",
    technologies: ["React", "Java", "Spring Boot", "REST APIs"],
    details: [
      "Connected a React interface with Spring Boot REST APIs.",
      "Implemented secure login and member onboarding.",
      "Developed real-time member-history tracking.",
    ],
  },
  {
    number: "03",
    type: "Android Application",
    title: "Campus Resource Finder",
    description:
      "An Android application that helps students discover campus facilities and services using search and location-based tools.",
    technologies: ["Java", "XML", "SQLite", "Google Maps API"],
    details: [
      "Integrated Google Maps for location-based resource discovery.",
      "Added advanced search filters and pagination.",
      "Implemented multilingual support and SQLite storage.",
    ],
  },
];


const experiences = [
  {
    role: "Associate Software Engineer",
    company: "VSquare IT Inc",
    location: "Malvern, PA",
    date: "Oct 2026 — Present",
    details: [
      "Develop backend services in Java, Python, and Clojure for Fulcrum, an insider risk intelligence platform that aggregates behavioral and cyber risk data into per-person risk profiles.",

      "Implemented encryption and decryption of sensitive data in Java and Clojure services, then cut people-details page load time from 68–90 seconds to under 2 seconds (~97%) while keeping encryption fully in place.",

      "Migrated infrastructure monitoring from Netdata to Prometheus, Grafana, Node Exporter, and cAdvisor, improving visibility into host and container health.",

      "Build and maintain Apache Flink pipelines that process risk-indicator data at scale, troubleshooting failures and improving reliability.",

      "Containerize backend services with Docker, and debug and refactor Java and Clojure code to improve stability and maintainability.",
    ],
  },
  {
    role: "Software Engineer Intern (Volunteer)",
    company: "GoSTEM",
    location: "Chicago, IL",
    date: "May 2025 — Nov 2025",
    details: [
      "Developed and enhanced GoSTEM’s educational web platform using Angular, TypeScript, HTML5, and CSS3 to support STEM education and community engagement.",

      "Maintained site functionality, updated educational content, and resolved front-end issues to improve accessibility and user experience.",

      "Collaborated with team members and volunteers on outreach initiatives supporting STEM learning for underserved students.",
    ],
  },
  {
    role: "Research Assistant",
    company: "Jay Chemicals Industries Pvt Ltd",
    location: "Gujarat, India",
    date: "Jun 2023 — Sep 2023",
    details: [
      "Built data-processing workflows for satellite oceanographic datasets across 13 coastal regions, including normalization, aggregation, and feature extraction.",

      "Improved model-ready data quality by 20% through missing-value handling, standardized transformations, and validation checks.",

      "Reached 96% reliability in sea-level assessment by improving preprocessing consistency and data-quality checks.",
    ],
  },
];


const skillGroups = [
  {
    title: "Languages",
    skills: [
      "TypeScript",
      "JavaScript",
      "Java",
      "Python",
      "C++",
      "C",
      "PHP",
    ],
  },
  {
    title: "Web & Frameworks",
    skills: [
      "React",
      "Next.js",
      "Spring Boot",
      "Node.js",
      "REST APIs",
      ".NET",
      "Django",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Databases & Cloud",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Oracle",
      "MongoDB",
      "Firebase",
      "AWS",
      "Oracle Cloud",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "Docker",
      "GitHub Actions",
      "Linux",
      "Pytest",
      "Postman",
      "Jira",
    ],
  },
];

const education = [
  {
    degree: "M.S. Information Technology & Management",
    university: "Illinois Institute of Technology",
    location: "Chicago, Illinois",
    date: "Aug 2024 — May 2026",
  },
  {
    degree: "Bachelor of Computer Application",
    university: "Charutar Vidya Mandal University",
    location: "Gujarat, India",
    date: "Mar 2020 — May 2023",
  },
];

const certificates = [
  "Meta Front End Developer",
  "IBM Full Stack Software Developer",
  "Penetration Testing & Digital Forensics",
  "Prompt Engineering — Vanderbilt University",
  "Data Engineering for AI and ML Pipelines",
];

function Icon({
  name,
  size = 20,
}: {
  name: string;
  size?: number;
}) {
  const paths: Record<string, React.ReactNode> = {
    overview: (
      <>
        <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
        <path d="M9 21v-8h6v8" />
      </>
    ),
    experience: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M3 13h18M10 13v2h4v-2" />
      </>
    ),
    projects: (
      <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    ),
    skills: (
      <>
        <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16" />
      </>
    ),
    education: (
      <>
        <path d="m2 10 10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6" />
      </>
    ),
    about: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2" />
      </>
    ),
    contact: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    resume: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h8" />
      </>
    ),
    arrow: <path d="M7 17 17 7M7 7h10v10" />,
    right: <path d="M4 12h16m-6-6 6 6-6 6" />,
    download: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5" />
        <path d="M4 16v5h16v-5" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
      </>
    ),
    moon: (
      <path d="M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3z" />
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="sectionHeading">
      <p className="sectionLabel">{label}</p>
      <h1>{title}</h1>

      {description && (
        <p className="sectionSubtitle">{description}</p>
      )}
    </div>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] =
    useState<Section>("overview");

  const [theme, setTheme] = useState<Theme>("dark");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [themeReady, setThemeReady] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
    }

    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;

    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme, themeReady]);

  useEffect(() => {
    function syncSection() {
      const hash = window.location.hash.slice(1);

      const matchingSection = navigation.find(
        (item) => item.id === hash
      );

      setActiveSection(matchingSection?.id ?? "overview");
    }

    syncSection();

    window.addEventListener("hashchange", syncSection);
    window.addEventListener("popstate", syncSection);

    return () => {
      window.removeEventListener("hashchange", syncSection);
      window.removeEventListener("popstate", syncSection);
    };
  }, []);

  function navigateTo(section: Section) {
    setActiveSection(section);
    setMobileMenuOpen(false);

    if (window.location.hash !== `#${section}`) {
      window.history.pushState(null, "", `#${section}`);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function toggleTheme() {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  }

  return (
    <div className="dashboard">

      {/* MOBILE HEADER */}

      <header className="mobileHeader">
        <button
          className="mobileBrand"
          onClick={() => navigateTo("overview")}
        >
          VL.
        </button>

        <button
          className="iconButton"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={
            mobileMenuOpen
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="portfolio-sidebar"
        >
          <Icon name={mobileMenuOpen ? "close" : "menu"} />
        </button>
      </header>

      {mobileMenuOpen && (
        <button
          className="mobileOverlay"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* PERSISTENT SIDEBAR */}

      <aside
        id="portfolio-sidebar"
        className={`sidebar ${
          mobileMenuOpen ? "sidebarOpen" : ""
        }`}
      >
        <div className="sidebarTop">

          <button
            className="brand"
            onClick={() => navigateTo("overview")}
          >
            <span className="brandLogo">VL.</span>

            <span className="brandText">
              <strong>Vyom Limbachiya</strong>
              <small>Portfolio</small>
            </span>
          </button>

          <nav
            className="sidebarNav"
            aria-label="Main navigation"
          >
            <p className="navLabel">WORKSPACE</p>

            {navigation.map((item) => (
              <button
                key={item.id}
                className={`navItem ${
                  activeSection === item.id ? "navActive" : ""
                }`}
                onClick={() => navigateTo(item.id)}
                aria-current={
                  activeSection === item.id
                    ? "page"
                    : undefined
                }
              >
                <Icon name={item.id} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="sidebarDivider" />

          <div className="sidebarLinks">
            <p className="navLabel">QUICK LINKS</p>

            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
            >
              <span>GitHub</span>
              <Icon name="arrow" size={15} />
            </a>

            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span>LinkedIn</span>
              <Icon name="arrow" size={15} />
            </a>

            <a href={`mailto:${links.email}`}>
              <span>Email</span>
              <Icon name="arrow" size={15} />
            </a>
          </div>

        </div>

        <div className="sidebarBottom">

          <a
            className="sidebarResume"
            href={links.resume}
            download
          >
            <Icon name="resume" />
            <span>Résumé</span>
            <Icon name="download" size={16} />
          </a>

          <div className="sidebarDivider" />

          <div className="themeControl">
            <span>Appearance</span>

            <button
              className="themeToggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${
                theme === "dark" ? "light" : "dark"
              } mode`}
            >
              <span
                className={
                  theme === "light" ? "themeActive" : ""
                }
              >
                <Icon name="sun" size={17} />
              </span>

              <span
                className={
                  theme === "dark" ? "themeActive" : ""
                }
              >
                <Icon name="moon" size={17} />
              </span>
            </button>
          </div>

        </div>
      </aside>

      {/* MAIN CONTENT AREA */}

      <main className="mainContent">

        <header className="topbar">
          <div className="breadcrumb">
            <span>Portfolio</span>
            <span className="breadcrumbSeparator">/</span>
            <strong>
              {
                navigation.find(
                  (item) => item.id === activeSection
                )?.label
              }
            </strong>
          </div>

          <span className="topbarLabel">
            Software Engineer
          </span>
        </header>

        <div className="pageContent" key={activeSection}>

          {/* OVERVIEW */}

          {activeSection === "overview" && (
            <section className="overviewPage">

              <div className="overviewHero">

                <p className="sectionLabel">HELLO, I'M</p>

                <h1>Vyom Limbachiya</h1>

                <h2>Associate Software Engineer</h2>

                <p className="overviewDescription">
                  Building reliable software, scalable backend
                  systems, and thoughtful web applications.
                </p>

                <div className="heroActions">

                  <button
                    className="primaryAction"
                    onClick={() => navigateTo("projects")}
                  >
                    View projects
                    <Icon name="right" size={18} />
                  </button>

                  <a
                    className="secondaryAction"
                    href={links.resume}
                    download
                  >
                    <Icon name="download" size={18} />
                    Download résumé
                  </a>

                </div>

              </div>

              <div className="overviewGrid">

                <article className="glassPanel experiencePreview">

                  <div className="panelHeading">
                    <h3>Experience</h3>

                    <button
                      className="textAction"
                      onClick={() => navigateTo("experience")}
                    >
                      View all
                      <Icon name="arrow" size={15} />
                    </button>
                  </div>

                  <div className="previewTimeline">

                    {experiences.map((experience) => (
                      <div
                        className="previewExperience"
                        key={experience.role}
                      >
                        <span className="timelineDot" />

                        <div className="previewExperienceContent">
                          <h4>{experience.company}</h4>
                          <p>{experience.role}</p>
                          <small>{experience.date}</small>
                        </div>
                      </div>
                    ))}

                  </div>
                </article>

                <div className="overviewSecondary">

                  <article className="glassPanel">

                    <div className="panelHeading">
                      <h3>Education</h3>

                      <button
                        className="textAction"
                        onClick={() => navigateTo("education")}
                        aria-label="View education"
                      >
                        <Icon name="arrow" size={17} />
                      </button>
                    </div>

                    <div className="educationPreview">
                      <h4>Illinois Institute of Technology</h4>
                      <p>
                        M.S. Information Technology & Management
                      </p>
                      <small>Aug 2024 — May 2026</small>
                    </div>

                  </article>

                  <article className="glassPanel">

                    <div className="panelHeading">
                      <h3>Tech Stack</h3>

                      <button
                        className="textAction"
                        onClick={() => navigateTo("skills")}
                        aria-label="View technical skills"
                      >
                        <Icon name="arrow" size={17} />
                      </button>
                    </div>

                    <p className="plainTechnologies">
                      Java · Python · React · Next.js ·
                      Spring Boot · Docker · SQL
                    </p>

                  </article>

                </div>
              </div>

              <div className="overviewProjects">

                <div className="panelHeading">
                  <h3>Selected Projects</h3>

                  <button
                    className="textAction"
                    onClick={() => navigateTo("projects")}
                  >
                    All projects
                    <Icon name="arrow" size={16} />
                  </button>
                </div>

                {projects.map((project) => (
                  <button
                    className="projectPreview"
                    key={project.title}
                    onClick={() => navigateTo("projects")}
                  >
                    <span className="projectIndex">
                      {project.number}
                    </span>

                    <span className="projectPreviewText">
                      <strong>{project.title}</strong>
                      <small>{project.type}</small>
                    </span>

                    <Icon name="arrow" size={19} />
                  </button>
                ))}

              </div>

            </section>
          )}

          {/* EXPERIENCE */}

          {activeSection === "experience" && (
            <section className="innerPage">

              <SectionHeading
                label="PROFESSIONAL EXPERIENCE"
                title="Where I've contributed."
                description="Software development and applied data research."
              />

              <div className="experienceList">

                {experiences.map((experience) => (
                  <article
                    className="experienceEntry"
                    key={experience.role}
                  >
                    <div className="experienceMeta">
                      <p>{experience.date}</p>
                      <span>{experience.location}</span>
                    </div>

                    <div className="experienceDetails">

                      <h2>{experience.role}</h2>
                      <h3>{experience.company}</h3>

                      <ul>
                        {experience.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>

                    </div>
                  </article>
                ))}

              </div>
            </section>
          )}

          {/* PROJECTS */}

          {activeSection === "projects" && (
            <section className="innerPage">

              <SectionHeading
                label="SELECTED WORK"
                title="Built to be useful."
                description="Web and mobile applications created to simplify everyday workflows."
              />

              <a
                className="textAction externalLink"
                href={links.github}
                target="_blank"
                rel="noreferrer"
              >
                Explore GitHub
                <Icon name="arrow" size={16} />
              </a>

              <div className="projectsList">

                {projects.map((project) => (
                  <article
                    className="projectEntry"
                    key={project.title}
                  >
                    <span className="projectIndex">
                      {project.number}
                    </span>

                    <div className="projectInformation">

                      <p className="projectCategory">
                        {project.type}
                      </p>

                      <h2>{project.title}</h2>

                      <p className="projectDescription">
                        {project.description}
                      </p>

                      <p className="plainTechnologies">
                        {project.technologies.join(" · ")}
                      </p>

                      <details className="projectDetails">
                        <summary>What I built</summary>

                        <ul>
                          {project.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </details>

                    </div>
                  </article>
                ))}

              </div>

            </section>
          )}

          {/* TECHNICAL SKILLS */}

          {activeSection === "skills" && (
            <section className="innerPage">

              <SectionHeading
                label="TECHNICAL TOOLKIT"
                title="Technologies I work with."
                description="Programming languages, frameworks, databases, cloud platforms, and development tools."
              />

              <div className="skillsList">

                {skillGroups.map((group) => (
                  <article
                    className="skillRow"
                    key={group.title}
                  >
                    <h2>{group.title}</h2>

                    <div className="skillNames">
                      {group.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>

                  </article>
                ))}

              </div>

            </section>
          )}

          {/* EDUCATION */}

          {activeSection === "education" && (
            <section className="innerPage">

              <SectionHeading
                label="EDUCATION & CERTIFICATES"
                title="The foundation."
                description="Academic qualifications and professional learning."
              />

              <div className="academicSection">

                <h2 className="subsectionTitle">Education</h2>

                {education.map((item) => (
                  <article
                    className="educationEntry"
                    key={item.degree}
                  >
                    <div>
                      <p className="entryDate">{item.date}</p>

                      <h3>{item.degree}</h3>

                      <p>{item.university}</p>

                      <small>{item.location}</small>
                    </div>

                    <Icon name="education" size={25} />
                  </article>
                ))}

              </div>

              <div className="certificationSection">

                <h2 className="subsectionTitle">Certificates</h2>

                {certificates.map((certificate, index) => (
                  <div
                    className="certificateRow"
                    key={certificate}
                  >
                    <span className="projectIndex">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p>{certificate}</p>
                  </div>
                ))}

              </div>

            </section>
          )}

          {/* ABOUT */}

          {activeSection === "about" && (
            <section className="innerPage">

              <SectionHeading
                label="ABOUT ME"
                title="A foundation in technology. A focus on building."
              />

              <div className="aboutText">

                <p>
                  I completed my master's degree in Information
                  Technology and Management at Illinois
                  Institute of Technology in May 2026, after
                  earning a bachelor's degree in Computer
                  Application.
                </p>

                <p>
                  My work covers responsive interfaces, backend
                  services, relational databases, automated
                  testing, and cloud deployment.
                </p>

                <p>
                  I enjoy turning practical problems into
                  applications that are clear, reliable,
                  and easy to use.
                </p>

                <a
                  className="secondaryAction"
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect on LinkedIn
                  <Icon name="arrow" size={17} />
                </a>

              </div>

              <div className="focusSection">

                <h2 className="subsectionTitle">
                  Areas of focus
                </h2>

                <div className="focusRow">
                  <span className="projectIndex">01</span>
                  <div>
                    <h3>Backend Development</h3>
                    <p>Java · Python · Spring Boot · REST APIs</p>
                  </div>
                </div>

                <div className="focusRow">
                  <span className="projectIndex">02</span>
                  <div>
                    <h3>Frontend Development</h3>
                    <p>React · Next.js · TypeScript</p>
                  </div>
                </div>

                <div className="focusRow">
                  <span className="projectIndex">03</span>
                  <div>
                    <h3>Cloud & Delivery</h3>
                    <p>AWS · Docker · GitHub Actions</p>
                  </div>
                </div>

              </div>

            </section>
          )}

          {/* CONTACT */}

          {activeSection === "contact" && (
            <section className="innerPage">

              <SectionHeading
                label="GET IN TOUCH"
                title="Let's connect."
                description="Have a role, project, or question in mind? Send me a message."
              />

              <div className="contactList">

                <a
                  className="contactRow"
                  href={`mailto:${links.email}`}
                >
                  <div>
                    <h3>Email</h3>
                    <p>{links.email}</p>
                  </div>

                  <Icon name="arrow" />
                </a>

                <a
                  className="contactRow"
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div>
                    <h3>LinkedIn</h3>
                    <p>Connect with me professionally.</p>
                  </div>

                  <Icon name="arrow" />
                </a>

                <a
                  className="contactRow"
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div>
                    <h3>GitHub</h3>
                    <p>Explore my repositories and projects.</p>
                  </div>

                  <Icon name="arrow" />
                </a>

                <a
                  className="contactRow"
                  href={links.resume}
                  download
                >
                  <div>
                    <h3>Résumé</h3>
                    <p>Download my professional résumé.</p>
                  </div>

                  <Icon name="download" />
                </a>

              </div>
            </section>
          )}

        </div>

        {/* FOOTER */}

        <footer className="dashboardFooter">
          <p>© 2026 Vyom Limbachiya</p>
          <span>Designed & developed by Vyom.</span>
        </footer>

      </main>
    </div>
  );
}
