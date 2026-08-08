import { ChevronUp } from "./Icons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a className="brand" href="#home">
            <span className="monogram" aria-hidden="true">
              MA
            </span>
            <span>MOHAMMED ARSHAD</span>
          </a>
          <p>IT Support &bull; API Integration &bull; AI Website Support &bull; Client-Focused Solutions.</p>
        </div>
        <div>
          <p className="footer-heading">Explore</p>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#skills">Capabilities</a>
            <a href="#work">Selected Work</a>
            <a href="#experience">Experience</a>
          </nav>
        </div>
        <div>
          <p className="footer-heading">Contact</p>
          <div className="footer-links">
            <a href="mailto:mohammedarsahad90421@gmail.com">Email Mohammed</a>
            <a href="tel:+917400649699">+91 7400649699</a>
            <a href="resume.pdf" download>
              Download Resume
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>&copy; 2026 Mohammed Arshad. All rights reserved.</span>
        <a className="back-top" href="#home">
          Back to top <ChevronUp />
        </a>
      </div>
    </footer>
  );
}
