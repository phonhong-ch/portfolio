import Image from "next/image";
import {
  caseStudies,
  demoProjects,
  education,
  experience,
  profile,
  skillGroups,
  stats,
} from "./content";

const nav = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#personal-projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

function SectionTitle({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <header className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
    </header>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="brand" href="#top">
            {profile.name}
          </a>
          <nav aria-label="Primary">
            <ul className="nav">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap" id="top">
          <div className="hero-top">
            <div className="hero-copy">
              <p className="eyebrow">Available for new opportunities</p>
              <h1>
                {profile.role}{" "}
                <span className="stack">{profile.stack}</span>
              </h1>
              <p className="lead">{profile.tagline}</p>
              <div className="actions">
                <a className="btn primary" href={profile.resumeUrl} download>
                  Download CV
                </a>
                <a className="btn" href={`mailto:${profile.email}`}>
                  Email me
                </a>
                <a className="btn ghost" href="#work">
                  See my work
                </a>
              </div>
            </div>

            {profile.photo && (
              <figure className="portrait">
                <Image
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  width={720}
                  height={1069}
                  sizes="(max-width: 720px) 200px, 280px"
                  loading="eager"
                />
              </figure>
            )}
          </div>

          <dl className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
                {s.detail && <p>{s.detail}</p>}
              </div>
            ))}
          </dl>
        </section>

        <section className="section wrap" aria-labelledby="about">
          <SectionTitle id="about" eyebrow="About" title="What I do" />
          <p className="prose">{profile.summary}</p>
        </section>

        <section className="section wrap" aria-labelledby="skills">
          <SectionTitle id="skills" eyebrow="Skills" title="Tools I work with" />
          <div className="skills">
            {skillGroups.map((g) => (
              <div className="card" key={g.title}>
                <h3>{g.title}</h3>
                <ul className="chips">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section wrap" aria-labelledby="work">
          <SectionTitle id="work" eyebrow="Selected work" title="Case studies" />
          <p className="note">
            Client code is confidential, so these are written as case studies: the problem, my
            role, and what changed.
          </p>
          <div className="cases">
            {caseStudies.map((c) => (
              <article className="card case" key={c.title}>
                <p className="meta">{c.context}</p>
                <h3>{c.title}</h3>
                <p className="role">{c.role}</p>
                <p>{c.summary}</p>
                <ul className="bullets">
                  {c.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <ul className="chips">
                  {c.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {demoProjects.length > 0 && (
            <>
              <h3 className="sub" id="personal-projects">Personal projects</h3>
              <p className="note">Independent work in game development and animated content production, using AI-assisted workflows alongside programming and creative review.</p>
              <div className="cases">
                {demoProjects.map((p) => (
                  <article className="card case" key={p.title}>
                    <figure className="project-art">
                      <Image src={p.image} alt={p.imageAlt} width={1254} height={1254} sizes="(max-width: 720px) 100vw, 440px" />
                      <figcaption>{p.caption}</figcaption>
                    </figure>
                    <p className="meta">{p.category}</p>
                    <h3>{p.title}</h3>
                    <p className="project-status">{p.status}</p>
                    <p>{p.description}</p>
                    <ul className="bullets">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                    {p.gallery && p.gallery.length > 0 && (
                      <section className="project-gallery" aria-label={`${p.title} screenshots`}>
                        <h4>In-game screenshots</h4>
                        <p className="meta">Development screenshots. Select an image to view full size.</p>
                        {p.gallery.map((shot) => (
                          <figure key={shot.src}>
                            <a href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={`${shot.caption} (opens full image in a new tab)`}>
                              <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 720px) 100vw, 440px" />
                            </a>
                            <figcaption>{shot.caption}</figcaption>
                          </figure>
                        ))}
                      </section>
                    )}
                    <details className="project-details">
                      <summary>Explore {p.title}</summary>
                      {p.sections.map((section) => (
                        <section key={section.title}>
                          <h4>{section.title}</h4>
                          <p>{section.text}</p>
                        </section>
                      ))}
                    </details>
                    <ul className="chips">
                      {p.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    {(p.demo || p.repo) && <p className="links">
                      {p.demo && <a href={p.demo}>Live demo</a>}
                      {p.repo && <a href={p.repo}>Source</a>}
                    </p>}
                  </article>
                ))}
              </div>
            </>
          )}
        </section>

        <section className="section wrap" aria-labelledby="experience">
          <SectionTitle id="experience" eyebrow="Experience" title="Where I've worked" />
          <ol className="timeline">
            {experience.map((j) => (
              <li key={`${j.company}-${j.period}`}>
                <div className="tl-head">
                  <h3>
                    {j.title} <span className="at">· {j.company}</span>
                  </h3>
                  <p className="period">{j.period}</p>
                </div>
                <p className="projects">
                  <strong>Projects:</strong> {j.projects}
                </p>
                <ul className="bullets">
                  {j.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="edu">
            <strong>Education:</strong> {education.degree}, {education.school}
          </p>
        </section>

        <section className="section wrap contact" aria-labelledby="contact">
          <SectionTitle id="contact" eyebrow="Contact" title="Let's talk" />
          <p className="prose">
            Looking for a Full Stack Developer role. The quickest way to reach me is email.
          </p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            {profile.linkedin && (
              <a className="btn" href={profile.linkedin}>
                LinkedIn
              </a>
            )}
            {profile.github && (
              <a className="btn" href={profile.github}>
                GitHub
              </a>
            )}
            <a className="btn ghost" href={profile.resumeUrl} download>
              Download CV
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <p>{profile.name} · {profile.role}</p>
        </div>
      </footer>
    </>
  );
}
