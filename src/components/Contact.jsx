import { useState } from "react";

function Contact() {
  const email = "preethipriti01@gmail.com";
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section className="contact section-padding" id="contact">
      <div className="section-shell">
        <div className="contact-panel reveal">
          <div className="contact-top">
            <span className="eyebrow">GET IN TOUCH</span>
            <span className="contact-star" aria-hidden="true">
              ✳
            </span>
          </div>

          <h2>
            Let&apos;s build
            <br />
            something <span>great.</span>
          </h2>

          <p>
            Looking for a React frontend developer, a project collaborator, or
            have a question about my work? Feel free to reach out.
          </p>

          <a className="contact-button" href={`mailto:${email}`}>
            Say hello <span>↗</span>
          </a>

          <div className="contact-bottom">
            <span>OPEN TO ROLES &amp; SELECT PROJECTS</span>
            <span className="contact-status">
              <i aria-hidden="true" /> Available to connect
            </span>
          </div>
        </div>

        <div className="contact-utility-grid reveal">
          {/* Card 01: Direct Email */}
          <div className="contact-utility-card">
            <div>
              <div className="contact-utility-top">
                <span className="contact-utility-index">01 • DIRECT EMAIL</span>
                <span className="contact-utility-symbol" aria-hidden="true">
                  ✦
                </span>
              </div>

              <h3 className="contact-utility-heading">{email}</h3>
              <p className="contact-utility-sub">
                Best for full-time frontend roles, freelance web builds, or
                project inquiries.
              </p>
            </div>

            <div className="contact-utility-actions">
              <a href={`mailto:${email}`} className="contact-action-btn">
                <span>Send email</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`contact-copy-btn ${copied ? "is-copied" : ""}`}
              >
                {copied ? "Copied to clipboard ✓" : "Copy email"}
              </button>
            </div>
          </div>

          {/* Card 02: Profiles & Resume */}
          <div className="contact-utility-card">
            <div>
              <div className="contact-utility-top">
                <span className="contact-utility-index">
                  02 • PROFILES &amp; RESUME
                </span>
                <span className="contact-utility-symbol" aria-hidden="true">
                  ⌘
                </span>
              </div>

              <h3 className="contact-utility-heading">
                Code, career &amp; CV.
              </h3>
              <p className="contact-utility-sub">
                Explore my code repositories, view my profile, or download my
                latest resume.
              </p>
            </div>

            <div className="contact-utility-actions">
              <a
                href="https://github.com/preethi-0117"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-btn"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/preethi-jp/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-btn"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="/PreethiJP_developer_Resume.pdf"
                download="PreethiJP_developer_Resume.pdf"
                className="contact-action-btn contact-action-dark"
              >
                <span>Resume</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;