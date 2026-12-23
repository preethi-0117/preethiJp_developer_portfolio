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
          I build fast, modern
          <br />
          web applications
          <br />
          <span className="highlight-text">built to scale.</span>
        </h1>

        <p className="hero-description">
          Frontend Developer with ~2 years of experience crafting responsive
          React interfaces, smooth interactions, and API-driven web
          applications.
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
            <strong>~2 Yrs</strong>
            <span>Frontend experience</span>
          </div>
          <div className="hero-stat">
            <strong>React</strong>
            <span>Modern web apps</span>
          </div>
          <div className="hero-stat">
            <strong>API & Cloud</strong>
            <span>Serverless integration</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />

        <div className="hero-card hero-card-main">
          <div className="card-topline">
            <span>FRONTEND ENGINEER</span>
            <span className="card-star">✳</span>
          </div>

          <div className="hero-monogram">P.</div>

          <div className="hero-card-bottom">
            <div>
              <span className="small-label">BUILDING WITH</span>
              <h3>Precision & clarity.</h3>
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



