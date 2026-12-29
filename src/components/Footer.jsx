
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="footer-logo">
          SA<span>.</span>
        </a>

        <p className="footer-message">
          Designed & built with passion by Swapnil Adlinge.
        </p>

        <div className="footer-socials">
          <a
            href="https://github.com/swapnil395"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/swapnil-adlinge"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>

          <a href="#home">Back to top ↑</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {currentYear} Swapnil Adlinge. All rights reserved.</span>
        <span>Built with React & creativity.</span>
      </div>
    </footer>
  );
}

export default Footer;
