const services = [
  {
    number: "01",
    icon: "✳",
    title: "React Web Development",
    description:
      "Building fast, modular web applications using React, JavaScript, and TypeScript with clean, maintainable component architecture.",
  },
  {
    number: "02",
    icon: "⌘",
    title: "Figma-to-Code & Responsive UI",
    description:
      "Translating Figma designs into pixel-accurate, mobile-first interfaces using Tailwind CSS and SCSS across all screen sizes.",
  },
  {
    number: "03",
    icon: "◈",
    title: "API & Serverless Integration",
    description:
      "Connecting frontends with REST APIs, Node.js, AWS Lambda, and DynamoDB to power dynamic, real-time web workflows.",
  },
  {
    number: "04",
    icon: "↗",
    title: "UI Refactoring & Polish",
    description:
      "Improving existing web apps with reusable components, smooth scroll/hover interactions, and cleaner layout consistency.",
  },
];

function Services() {
  return (
    <section className="services section-padding" id="services">
      <div className="section-shell">
        <div className="section-heading reveal">
          <div>
            <span className="eyebrow">WHAT I DO</span>
            <h2>
              Bringing ideas
              <br />
              <span className="serif-accent">to the screen.</span>
            </h2>
          </div>
          <p>
            From Figma layouts to live API-driven applications, I focus on
            building responsive interfaces that are clean, fast, and reliable.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card reveal" key={service.number}>
              <div className="service-card-top">
                <span className="service-number">{service.number}</span>
                <span className="service-icon" aria-hidden="true">
                  {service.icon}
                </span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="service-bottom-line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;