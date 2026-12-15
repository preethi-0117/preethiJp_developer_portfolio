function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-content">
        <div className="availability">
          <span className="availability-dot" />
          FRONTEND DEVELOPER
        </div>

        <p className="hero-intro">Hello, I'm Preethi 👋</p>

        <h1>
          I build digital
          <br />
          experiences that
          <br />
          <span className="highlight-text">feel different.</span>
        </h1>

        <p className="hero-description">
          I turn ideas into beautiful, responsive and user-friendly websites.
          Focused on thoughtful design, clean code and smooth experiences.
        </p>

        <div className="hero-actions">
          <a href="#work" className="button-primary">
            Explore my work <span>↗</span>
          </a>
          <a href="#contact" className="button-secondary">
            Let's connect <span>→</span>
          </a>
        </div>

        <div className="hero-bottom">
          <div className="hero-stat">
            <strong>2</strong>
            <span>Years of experience</span>
          </div>
          <div className="hero-stat">
            <strong>React</strong>
            <span>Frontend development</span>
          </div>
          <div className="hero-stat">
            <strong>UI/UX</strong>
            <span>User-focused design</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />

        <div className="hero-card hero-card-main">
          <div className="card-topline">
            <span>CREATIVE DEVELOPER</span>
            <span className="card-star">✳</span>
          </div>

          <div className="hero-monogram">P.</div>

          <div className="hero-card-bottom">
            <div>
              <span className="small-label">DESIGNING WITH</span>
              <h3>Purpose & passion.</h3>
            </div>
            <span className="card-arrow">↗</span>
          </div>
        </div>

        <div className="floating-tag tag-code">
          <span className="tag-icon">&lt;/&gt;</span>
          Clean code
        </div>

        <div className="floating-tag tag-responsive">
          <span className="tag-icon">✳</span>
          Responsive UI
        </div>

        <div className="hero-decoration decoration-one">✳</div>
        <div className="hero-decoration decoration-two">+</div>
      </div>

      <a href="#work" className="scroll-indicator">
        <span className="scroll-line" />
        SCROLL TO EXPLORE
      </a>
    </section>
  );
}

export default Hero;



