
import React from "react";

const projects = [
  {
    number: "01",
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
    ],
  },
    {
    number: "02",
    category: "HR & BUSINESS MANAGEMENT",
    title: "Employee & Payroll Management System",
    description:
      "A management interface for employee workflows, salary information, barcode-related operations, and business administration.",
    image: "/images/bmt_project.jpg",
    technologies: ["React", "JavaScript", "Dashboard UI", "API Integration"],
  },
  {
    number: "03",
    category: "BUSINESS & CORPORATE",
    title: "Corporate Business Software",
    description:
      "A modern business software solution designed to present company services, showcase projects, and create a smooth browsing experience across devices.",
    image: "/images/corporate-website.jpg",
    technologies: ["React", "JavaScript", "SCSS", "Responsive Design"],
  },
  {
    number: "04",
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
    category: "EDUCATION & MANAGEMENT",
    title: "Student Admission Management System",
    description:
      "An intuitive admission interface with structured forms, student information views, and administrative screens designed to simplify admission workflows.",
    image: "/images/admission_project.jpg",
    technologies: ["React", "JavaScript", "Form Handling", "API Integration"],
  },
  {
    number: "06",
    category: "INTERIOR DESIGN & SHOWCASE",
    title: "Interior Design Showcase Website",
    description:
      "A modern interior design showcase website featuring responsive layouts, interactive product catalogs, design categories, product variations, and contact forms for customer enquiries.",
    image: "/images/nido_project.jpg",
    technologies: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "JavaScript",
      "TypeScript",
    ],
  },
];

function Projects() {
  return (
    <section className="projects section-padding" id="work">
      <div className="section-shell">

        <div className="projects-heading reveal">
          <div className="projects-heading-left">
            <span className="eyebrow">A SELECTION OF MY WORK</span>

            <h2>
              Things I've <span className="serif-accent">worked on.</span>
            </h2>
          </div>

          <p>
            From business websites to custom web applications, I build
            responsive, intuitive, and visually engaging digital experiences
            that help businesses connect with their users.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card reveal" key={project.number}>

              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                />

                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-content">

                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <span className="project-arrow">↗</span>
                </div>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

              </div>
            </article>
          ))}
        </div>

        <div className="projects-bottom reveal">
          <div className="projects-bottom-content">
            <span className="projects-bottom-label">
              HAVE A PROJECT IN MIND?
            </span>
            <h3>
              Let's create something
              <span> amazing together.</span>
            </h3>
            <p>
              Have an idea for your next website? Let's turn it into
              a beautiful and engaging digital experience.
            </p>
          </div>

          <a href="#contact" className="projects-bottom-link">
            <span>Let's work together</span>
            <span className="projects-bottom-arrow">↗</span>
          </a>

          <div className="projects-bottom-decoration"></div>
        </div>

      </div>
    </section>
  );
}

export default Projects;
