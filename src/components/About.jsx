function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="section-shell about-grid">
        <div className="about-visual reveal">
          <div className="about-image-card">
            <div className="about-card-top">
              <span className="about-card-tag">DEVELOPER PROFILE</span>
              <span className="about-spark" aria-hidden="true">
                ✳
              </span>
            </div>

            <div className="about-card-body">
              <div className="about-metric">
                <strong>~2 Yrs</strong>
                <span>Building production web interfaces &amp; APIs</span>
              </div>

              <div className="about-pillars">
                <div>
                  <span>01</span>
                  <p>Component-driven React &amp; TypeScript architecture</p>
                </div>
                <div>
                  <span>02</span>
                  <p>Pixel-accurate responsive layouts from Figma</p>
                </div>
                <div>
                  <span>03</span>
                  <p>RESTful AWS Lambda &amp; DynamoDB integration</p>
                </div>
              </div>
            </div>

            <div className="about-visual-caption">
              <span>CURIOUS MIND.</span>
              <span>CLEAN CODE.</span>
              <span>CONTINUOUS GROWTH.</span>
            </div>
          </div>

          <div className="about-sticker">
            Clean code &amp; thoughtful details make all the difference.
          </div>
        </div>

        <div className="about-content reveal">
          <span className="eyebrow">A LITTLE ABOUT ME</span>
          <h2>
            More than just
            <br />
            <span className="serif-accent">writing code.</span>
          </h2>

          <p className="about-lead">
            I&apos;m Preethi, a frontend developer focused on building fast,
            responsive, and reliable web applications.
          </p>

          <p>
            With around 2 years of hands-on experience, I work primarily with
            React, JavaScript, and TypeScript to turn Figma designs and product
            ideas into clean, reusable interfaces. Alongside frontend
            engineering, I also build and integrate RESTful serverless APIs
            using Node.js, AWS Lambda, and DynamoDB.
          </p>

          <p>
            I care deeply about the small details—consistent spacing, smooth
            interactions, and maintainable component structure—while continuously
            exploring better tools and patterns for the modern web.
          </p>

          <div className="about-details">
            <div>
              <span>BASED IN</span>
              <strong>Kanyakumari Dist, India</strong>
            </div>
            <div>
              <span>FOCUS</span>
              <strong>React &amp; Serverless Web Apps</strong>
            </div>
          </div>

          <a href="#contact" className="text-link">
            Let&apos;s work together <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;