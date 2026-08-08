import { ArrowRight, Plus } from "./Icons";
import { trustItems } from "../data";

export default function Hero() {
  return (
    <>
      <section className="hero" id="home" aria-labelledby="hero-heading">
        <div className="hero-portrait-wrap">
          <img
            className="hero-portrait"
            src="/images/portrait.jpg"
            width={1600}
            height={2000}
            alt="Portrait of Mohammed Arshad"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="container hero-grid">
          <div className="availability">
            <i aria-hidden="true"></i>Based in Jabalpur, India
          </div>
          <p className="hero-kicker">IT Support &bull; API Integration &bull; AI Website Support</p>
          <h1 id="hero-heading">
            MOHAMMED
            <br />
            ARSHAD<span className="accent-text">.</span>
          </h1>
          <p className="hero-description">
            IT Support &amp; API Integration Executive helping teams keep systems connected, issues resolved, and
            client experiences moving forward.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#contact">
              Let's Work Together
              <ArrowRight />
            </a>
            <a className="button-ghost" href="#work">
              View My Work
              <Plus />
            </a>
          </div>
        </div>
        <div className="hero-experience" aria-label="Four plus years of professional experience">
          <strong data-counter="4" data-suffix="+">
            4+
          </strong>
          <span>Years professional experience</span>
        </div>
        <div className="hero-caption">Technical support that connects people and systems</div>
      </section>

      <aside className="trust-band" aria-label="Professional focus areas">
        <div className="container trust-wrap">
          <div className="trust-label">Current professional focus</div>
          <div className="trust-items">
            {trustItems.map((item) => (
              <span className="trust-item" key={item.n}>
                <span>{item.n}</span>
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
