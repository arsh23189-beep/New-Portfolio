import type { ReactNode } from "react";
import { IconSupport, IconApi, IconAi, IconRecords, IconTally, IconTeam } from "./Icons";

type Service = { icon: ReactNode; title: string; desc: string; delay?: string };

const services: Service[] = [
  {
    icon: <IconSupport />,
    title: "IT Technical Support",
    desc: "Hands-on assistance for software, connectivity, and day-to-day technical issues affecting clients or internal teams.",
  },
  {
    icon: <IconApi />,
    title: "API Integration Support",
    desc: "Support for connecting internal systems with third-party services and helping teams keep data moving smoothly.",
    delay: "reveal-delay-1",
  },
  {
    icon: <IconAi />,
    title: "AI Website Support",
    desc: "Contribution to the development and maintenance of AI-powered website features alongside development teams.",
    delay: "reveal-delay-2",
  },
  {
    icon: <IconRecords />,
    title: "Digital Record Management",
    desc: "Organized data entry, reporting, and digital record support for day-to-day business administration.",
  },
  {
    icon: <IconTally />,
    title: "Tally & Office Support",
    desc: "Administrative support using Tally and MS Office, with attention to accurate records and smooth operations.",
    delay: "reveal-delay-1",
  },
  {
    icon: <IconTeam />,
    title: "Team & Client Coordination",
    desc: "Clear communication between clients, operations, and development teams to keep support work on track.",
    delay: "reveal-delay-2",
  },
];

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-intro reveal">
          <div>
            <p className="eyebrow">Services</p>
            <h2 id="services-heading">What I can do for you.</h2>
          </div>
          <p className="section-copy">
            Support designed for the operational moments that need technical clarity, steady follow-through, and clear
            communication.
          </p>
        </div>
        <div className="service-grid">
          {services.map((s) => (
            <article className={`service reveal${s.delay ? " " + s.delay : ""}`} key={s.title}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
