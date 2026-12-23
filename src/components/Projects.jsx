import React, { useState } from "react";

const projects = [
  {
    number: "01",
    filter: "Web Apps",
    category: "SPORTS & BOOKING",
    title: "Sports Facility Booking Platform",
    description:
      "A responsive sports booking platform with interactive court selection, slot booking, user registration, tournament management, and location-based booking features.",
    image: "/images/badminton_project.jpg",
    technologies: [
      "React",
      "Node.js",
      "AWS Lambda",
      "Amazon DynamoDB",
      "SCSS",
    ],
    },
  {
    number: "02",
    filter: "Business Systems",
    category: "HR & BUSINESS MANAGEMENT",
    title: "Employee & Payroll Management System",
    description:
      "A management interface for employee workflows, salary information, barcode-related operations, and business administration.",
    image: "/images/bmt_project.jpg",
    technologies: ["React", "JavaScript", "REST APIs", "Responsive UI"],
  },
  {
    number: "03",
    filter: "Websites",
    category: "BUSINESS & CORPORATE",
    title: "Corporate Business Software",
    description:
      "A modern business software solution designed to present company services, showcase projects, and create a smooth browsing experience across devices.",
    image: "/images/corporate-website.jpg",
    technologies: ["React", "JavaScript", "SCSS", "Responsive Design"],
    },
  {
    number: "04",
    filter: "Web Apps",
    category: "FINANCE & MANAGEMENT",
    title: "Finance & Loan Management Application",
    description:
      "A finance application featuring loan management, customer information, administrative interfaces, AI-powered assistance, and automated email communication.",
    image: "/images/loanApp_project.jpg",
    technologies: [
      "React",
      "Python",
      "Flask",
      "MySQL",
      "PythonAnywhere",
      "Gemini AI",
      "EmailJS",
    ],
  },
  {
    number: "05",
    filter: "Business Systems",
    category: "EDUCATION & MANAGEMENT",
    title: "Student Admission Management System",
    description:
      "An intuitive admission interface with structured forms, student information views, and administrative screens designed to simplify admission workflows.",
    image: "/images/admission_project.jpg",
    technologies: ["React", "JavaScript", "Form Validation", "API Integration"],
  },
  {
    number: "06",
    filter: "Websites",
    category: "INTERIOR DESIGN & SHOWCASE",
    title: "Interior Design Showcase Website",
    description:
      "A modern interior design showcase website featuring responsive layouts, interactive product catalogs, design categories, product variations, and contact forms for customer enquiries.",
    image: "/images/nido_project.jpg",
    technologies: ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
];

const filters = ["All", "Web Apps", "Business Systems", "Websites"];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.filter === activeFilter);

  return (
    <section className="projects section-padding" id="work">
      <div className="section-shell">
        <div className="projects-heading reveal">
          <div className="projects-heading-left">
            <span className="eyebrow">SELECTED WORK</span>
            <h2>
              Things I&apos;ve <span className="serif-accent">worked on.</span>
            </h2>
          </div>

          <div className="projects-heading-right">
            <p>
              From business websites to custom web applications, I build
              responsive, clear, and practical digital experiences backed by clean
              frontend and API integration.
            </p>

            <div
              className="projects-filters"
              role="tablist"
              aria-label="Filter projects"
            >
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={`filter-pill ${
                    activeFilter === filter ? "is-active" : ""
                  }`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article className="project-card reveal visible" key={project.number}>
              <div className="project-stage">
                <div className="project-stage-bar">
                  <div className="stage-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="project-category">{project.category}</span>
                  <span className="project-number">{project.number}</span>
                </div>

                <div className="project-image">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </div>
              </div>

              <div className="project-content">

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-bottom reveal visible">
          <div className="projects-bottom-content">
            <span className="projects-bottom-label">
              HAVE A PROJECT IN MIND?
            </span>
            <h3>
              Let&apos;s create something
              <span> practical &amp; engaging.</span>
            </h3>
            <p>
              Have a website or web app idea in mind? Let&apos;s turn it into a
              clean, responsive, and reliable digital experience.
            </p>
          </div>

          <a href="#contact" className="projects-bottom-link">
            <span>Let&apos;s work together</span>
            <span className="projects-bottom-arrow">↗</span>
          </a>

          <div className="projects-bottom-decoration"></div>
        </div>

      </div>
    </section>
  );
}

export default Projects;
