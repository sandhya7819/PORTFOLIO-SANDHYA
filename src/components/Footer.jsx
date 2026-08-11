import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">

        <div>
          <strong>Sandhya</strong>
          <small>Full Stack MERN Developer</small>
        </div>

        <div className="footer-social">

          <a
            href="https://github.com/sandhya7819"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Icon name="github" size={18} />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sandhya-028406281/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Icon name="linkedin" size={18} />
            LinkedIn
          </a>

          <a
            className="top"
            href="#home"
            aria-label="Back to top"
          >
            <Icon name="arrow" size={15} />
          </a>

        </div>

        <small>
          © {new Date().getFullYear()} Sandhya. All rights reserved.
        </small>

      </div>
    </footer>
  );
}