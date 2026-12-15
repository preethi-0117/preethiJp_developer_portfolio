function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="section-shell about-grid">
        <div className="about-visual reveal">
          <div className="about-image-card">
            <div className="about-big-letter">P</div>
            <div className="about-visual-caption">
              <span>CURIOUS MIND.</span>
              <span>CREATIVE APPROACH.</span>
              <span>CONTINUOUS GROWTH.</span>
            </div>
            <span className="about-spark">✳</span>
          </div>
          <div className="about-sticker">A little creativity goes a long way.</div>
        </div>

        <div className="about-content reveal">
          <span className="eyebrow">A LITTLE ABOUT ME</span>
          <h2>
            More than just
            <br />
            <span className="serif-accent">writing code.</span>
          </h2>

          <p className="about-lead">
            I'm Preethi, a frontend developer who enjoys turning ideas into
            meaningful digital experiences.
          </p>

          <p>
            With around 2 years of experience, I work primarily with React
            and JavaScript to build modern, responsive and user-friendly
            websites. I enjoy solving UI challenges, creating reusable
            components and paying attention to the small details that make a
            website feel complete.
          </p>

          <p>
            I'm always learning, exploring new technologies and looking for
            better ways to build for the web.
          </p>

          <div className="about-details">
            <div>
              <span>BASED IN</span>
              <strong>Kanyakumari Dist, India</strong>
            </div>
            <div>
              <span>FOCUS</span>
              <strong>Frontend Development</strong>
            </div>
          </div>

          <a href="#contact" className="text-link">
            Let's work together <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;