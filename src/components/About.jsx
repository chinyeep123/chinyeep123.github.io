import { links, services } from "../data/profile";

const medium = links.find((l) => l.label === "Medium");

export default function About() {
  return (
    <section id="about" className="section container">
      <SectionHead index="01" title="About" />
      <div className="about">
        <div className="about__text reveal">
          <p className="lead">
            I'm a senior software engineer specialising in enterprise systems: software that sits at the
            centre of how a business runs.
          </p>
          <p>
            My recent work spans ERP modules for FMCG operations, an HR attendance system for
            Japan, and SAP integration, delivered through Docker-based CI/CD pipelines. I work
            closely with Sales, Supply Chain, Operations and HR to turn requirements into
            dependable systems, and with teams across Japan, Indonesia, China and Malaysia.
          </p>
          <p>
            Beyond writing code, I set architecture and coding standards, run code reviews, and
            take part in technical hiring. I also write about development on Medium and
            Tealfeed.{" "}
            <a href={medium.url} target="_blank" rel="noreferrer" className="link-inline">
              Read my articles ↗
            </a>
          </p>
        </div>

        <ul className="services">
          {services.map((s, i) => (
            <li key={s.title} className="service card reveal" style={{ "--d": `${i * 80}ms` }}>
              <span className="service__num">0{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SectionHead({ index, title, children }) {
  return (
    <div className="section-head reveal">
      <span className="section-head__index">{index}</span>
      <h2>{title}</h2>
      {children && <p className="section-head__sub">{children}</p>}
    </div>
  );
}
