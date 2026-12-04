import { useMemo, useState } from "react";
import { projects, projectCategories } from "../data/projects";
import { SectionHead } from "./About";

const INITIAL = 6;

export default function Work() {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);

  const featured = projects.filter((p) => p.featured);
  const rest = useMemo(
    () =>
      projects.filter((p) => !p.featured && (filter === "all" || p.category === filter)),
    [filter]
  );
  const visible = expanded ? rest : rest.slice(0, INITIAL);

  const counts = useMemo(() => {
    const c = {};
    projects.forEach((p) => {
      if (!p.featured) c[p.category] = (c[p.category] || 0) + 1;
    });
    return c;
  }, []);

  return (
    <section id="work" className="section container">
      <SectionHead index="03" title="Selected work">
        A selection of products, platforms and campaign sites I have delivered.
      </SectionHead>

      <div className="featured">
        {featured.map((p, i) => (
          <ProjectCard key={p.name} project={p} large style={{ "--d": `${(i % 2) * 80}ms` }} />
        ))}
      </div>

      <div className="archive">
        <div className="archive__bar reveal">
          <h3>More projects</h3>
          <div className="chips" role="tablist" aria-label="Filter projects">
            <Chip active={filter === "all"} onClick={() => setFilter("all")}>
              All <small>{projects.length - featured.length}</small>
            </Chip>
            {Object.entries(projectCategories).map(([key, label]) =>
              counts[key] ? (
                <Chip key={key} active={filter === key} onClick={() => setFilter(key)}>
                  {label} <small>{counts[key]}</small>
                </Chip>
              ) : null
            )}
          </div>
        </div>

        <div className="grid">
          {visible.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>

        {rest.length > INITIAL && (
          <div className="archive__more">
            <button className="btn btn--ghost" onClick={() => setExpanded((e) => !e)}>
              {expanded ? "Show less" : `Show all ${rest.length}`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Chip({ active, children, ...props }) {
  return (
    <button
      role="tab"
      aria-selected={active}
      className={`chip ${active ? "is-active" : ""}`}
      {...props}
    >
      {children}
    </button>
  );
}

function ProjectCard({ project, large, style }) {
  const [status, setStatus] = useState("loading"); // loading | loaded | error
  const { name, description, note, tags, image, url, category } = project;
  const isRepo = url.includes("github.com");

  return (
    <article className={`project card ${large ? "project--large reveal" : ""}`} style={style}>
      <a href={url} target="_blank" rel="noreferrer" className="project__media" data-cat={category} tabIndex={-1}>
        <div className="project__fallback" aria-hidden="true">
          <span className="project__fallback-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="project__fallback-name">{name}</span>
          <span className="project__fallback-url">{url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
        </div>
        {status !== "error" && (
          <img
            src={image}
            alt=""
            loading="lazy"
            className={status === "loaded" ? "is-loaded" : ""}
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("error")}
          />
        )}
      </a>
      <div className="project__body">
        <p className="project__cat">{projectCategories[category]}</p>
        <h3>
          <a href={url} target="_blank" rel="noreferrer">
            {name}
          </a>
        </h3>
        <p className="project__desc">{description}</p>
        {note && <p className="project__note">{note}</p>}
        <ul className="tags">
          {tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <a href={url} target="_blank" rel="noreferrer" className="link-arrow project__link">
          {isRepo ? "View code" : "Visit site"} ↗
        </a>
      </div>
    </article>
  );
}
