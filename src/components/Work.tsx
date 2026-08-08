import { useState } from "react";
import { ArrowRight } from "./Icons";
import { projects, filters, caseNotes, type CaseNote } from "../data";
import CaseModal from "./CaseModal";

export default function Work() {
  const [active, setActive] = useState("all");
  const [note, setNote] = useState<CaseNote | null>(null);

  return (
    <section className="section work" id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-intro reveal">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="work-heading">Where I contribute.</h2>
          </div>
          <div className="filter-bar" role="group" aria-label="Filter work areas">
            {filters.map((f) => (
              <button
                key={f.key}
                className={`filter-button${active === f.key ? " active" : ""}`}
                type="button"
                aria-pressed={active === f.key}
                onClick={() => setActive(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <p className="work-note">
          Client names and project-specific results are not published. These contribution areas reflect the work
          described in Mohammed's professional experience.
        </p>
        <div className="project-grid" id="project-grid">
          {projects.map((p) => {
            const visible = active === "all" || p.category === active;
            return (
              <article
                key={p.caseKey}
                className={`project reveal${p.tall ? " tall" : ""}${p.delay ? " " + p.delay : ""}${
                  visible ? "" : " is-hidden"
                }`}
                data-category={p.category}
              >
                <div className="project-visual">
                  <img src={p.image} alt={p.alt} loading="lazy" />
                </div>
                <div className="project-content">
                  <span className="project-type">{p.type}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="project-meta">
                    {p.meta.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                  <button
                    className="text-link case-button"
                    type="button"
                    onClick={() => setNote(caseNotes[p.caseKey])}
                  >
                    Open case note <ArrowRight />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CaseModal note={note} onClose={() => setNote(null)} />
    </section>
  );
}
