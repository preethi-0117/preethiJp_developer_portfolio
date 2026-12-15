function Footer() {
  return (
    <footer className="footer">
      <div className="section-shell footer-content">
        <a href="#home" className="logo footer-logo">
          preethi<span>.</span>
        </a>

        <p>Designed with intention. Built with curiosity.</p>

        <div className="footer-links">
          <a href="#home">Back to top ↑</a>
          <span>© {new Date().getFullYear()} Preethi</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;