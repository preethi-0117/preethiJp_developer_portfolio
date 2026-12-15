import React from "react";

const experiences = [
  {
    index: "01",
    symbol: "✦",
    role: "Frontend & Full-Stack Developer",
    company: "Althi Solutions",
    type: "Full-Time",
    period: "2024 — Present",
    focusLabel: "Core Focus",
    focusValue: "React UI + AWS Serverless",
    summary:
      "Building responsive web interfaces with React while developing and integrating scalable serverless APIs and cloud databases.",
    highlights: [
      "Architected responsive, component-based web applications and multi-branch booking workflows using React, JavaScript, and TypeScript.",
      "Crafted clean, scalable UI architectures with Tailwind CSS and SCSS, ensuring cross-device consistency and smooth user interactions.",
      "Built and deployed RESTful serverless endpoints using Node.js and AWS Lambda to power real-time form processing and business logic.",
      "Structured NoSQL schemas and managed high-availability data operations in AWS DynamoDB for user registrations and dynamic content.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "AWS Lambda",
      "AWS DynamoDB",
      "Tailwind CSS",
      "SCSS",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="exp-section">
      <div className="exp-container">
        <div className="exp-header">
          <div>
            <p className="exp-eyebrow">My Journey</p>
            <h2 className="exp-title">
              Where I&apos;ve{" "}
              <span className="exp-title-accent">built &amp; grown.</span>
            </h2>
          </div>

          <p className="exp-subtitle">
            Combining thoughtful frontend craftsmanship with full-stack AWS
            serverless architecture to deliver complete web applications.
          </p>
        </div>

        <div className="exp-list">
          {experiences.map((exp) => (
            <article key={exp.index} className="exp-card">
              <div className="exp-left">
                <div>
                  <div className="exp-card-heading">
                    <span>{exp.index}</span>
                    <span className="exp-period-pill">{exp.period}</span>
                    <span className="exp-symbol" aria-hidden="true">
                      {exp.symbol}
                    </span>
                  </div>

                  <h3 className="exp-role">{exp.role}</h3>
                  <p className="exp-company">
                    {exp.company}{" "}
                    <span className="exp-type">• {exp.type}</span>
                  </p>
                </div>

                <div className="exp-focus-box">
                  <div>
                    <p className="exp-focus-label">{exp.focusLabel}</p>
                    <p className="exp-focus-value">{exp.focusValue}</p>
                  </div>
                  <span className="exp-focus-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </div>

              <div className="exp-right">
                <div>
                  <p className="exp-summary">{exp.summary}</p>

                  <ul className="exp-highlights">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="exp-highlight-item">
                        <span className="exp-bullet" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="exp-tech-block">
                  <p className="exp-tech-heading">Technologies Used</p>
                  <div className="exp-tech-tags">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="exp-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}