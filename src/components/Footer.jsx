
function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <h2>Dev<span>Portfolio.</span></h2>
          <p>
            Python Full Stack Developer passionate about
            building modern and user-friendly web applications.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <h3>Connect With Me</h3>

          <a href="https://github.com/devan021203"
             target="_blank"
             rel="noopener noreferrer">
            GitHub
          </a>

          <a href="https://www.linkedin.com/"
             target="_blank"
             rel="noopener noreferrer">
            LinkedIn
          </a>

          <a href="mailto:your-email@example.com">
            Email
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Devan Sonawane.
          All Rights Reserved.
        </p>

        <a href="#home" className="back-to-top">
          Back to Top ↑
        </a>
      </div>

    </footer>
  );
}

export default Footer;
