import type { ReactNode } from "react";
import { education } from "../data";
import { IconCollab, IconMethod, IconAdapt, Check } from "./Icons";

type Approach = { icon: ReactNode; title: string; desc: string };

const approach: Approach[] = [
  {
    icon: <IconCollab />,
    title: "Collaborative by default",
    desc: "Comfortable coordinating with clients, operations teams, and developers around the same issue.",
  },
  {
    icon: <IconMethod />,
    title: "Clear, methodical troubleshooting",
    desc: "Focused on understanding the problem, narrowing the cause, and helping move toward a resolution.",
  },
  {
    icon: <IconAdapt />,
    title: "Adaptable across functions",
    desc: "Experience supporting technical, administrative, sales, and client-facing work.",
  },
  {
    icon: <Check />,
    title: "Goal-oriented follow-through",
    desc: "Brings determination and organized support to the work that needs attention next.",
  },
];

export default function Credentials() {
  return (
    <section className="section credentials" aria-labelledby="education-heading">
      <div className="container credentials-layout">
        <div className="reveal">
          <p className="eyebrow">Education</p>
          <h2 id="education-heading">A business and computer applications foundation.</h2>
          <div className="education-list">
            {education.map((ed) => (
              <article className="education" key={ed.mark}>
                <span className="education-mark">{ed.mark}</span>
                <div>
                  <h3>{ed.title}</h3>
                  <p>{ed.school}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="reveal reveal-delay-1">
          <p className="eyebrow">Why work with me</p>
          <h2>Practical strengths for responsive support.</h2>
          <ul className="approach-list">
            {approach.map((a) => (
              <li key={a.title}>
                {a.icon}
                <div>
                  <strong>{a.title}</strong>
                  <span>{a.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
