const services = [
  {
    number: "01",
    icon: "✳",
    title: "Frontend Development",
    description:
      "Building responsive, reliable and maintainable interfaces using modern frontend technologies.",
  },
  {
    number: "02",
    icon: "⌘",
    title: "Responsive Web Design",
    description:
      "Creating layouts that look and work beautifully across mobile, tablet and desktop screens.",
  },
  {
    number: "03",
    icon: "↗",
    title: "Interactive Experiences",
    description:
      "Adding thoughtful interactions, animations and intuitive navigation to improve usability.",
  },
  {
    number: "04",
    icon: "◈",
    title: "Website Improvements",
    description:
      "Improving existing websites with cleaner layouts, reusable components and better user experiences.",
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
            From the first layout to the final interaction, I care about
            creating digital experiences that are simple and effective.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card reveal" key={service.number}>
              <div className="service-card-top">
                <span className="service-number">{service.number}</span>
                <span className="service-icon">{service.icon}</span>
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