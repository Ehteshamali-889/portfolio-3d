import Image from "next/image";
import { Badge } from "@/components/Badge";
import { CopyEmail } from "@/components/CopyEmail";
import { Router } from "@/components/Router";
import { builds, me, products, toolbox, work } from "@/lib/data";

const out = { target: "_blank", rel: "noopener noreferrer" };

export default function Home() {
  return (
    <>
      <header className="hero">
        <nav className="wrap" aria-label="Main">
          <a className="mark" href="#top">
            {me.name}
          </a>
          <span>
            <a href="#products">Live products</a>
            <a href="#work">Work</a>
            <a href="#builds">Builds</a>
            <a href="#contact">Contact</a>
          </span>
        </nav>
        <div className="wrap intro" id="top">
          <div>
            <h1>Software that ships, and stays live.</h1>
            <p>
              <strong>{me.name}</strong>, {me.role.toLowerCase()} in {me.place}. {me.intro}
            </p>
            <div className="actions">
              <a className="btn" href="#products">
                See the live products
              </a>
              <a className="btn ghost" href={`mailto:${me.email}`}>
                Email me
              </a>
            </div>
          </div>
        </div>
        <Badge />
      </header>

      <main>
        <section className="skills" aria-labelledby="skills-title">
          <div className="wrap">
            <h2 id="skills-title">Pick a skill, see the proof</h2>
            <Router />
          </div>
        </section>

        <section className="wrap" id="products">
          <h2>Two products you can open right now</h2>
          {products.map((p) => (
            <article className="product" id={p.id} key={p.id}>
              <a className="frame" href={p.url} {...out}>
                <span>{p.url.replace("https://", "")}</span>
                <Image
                  src={p.shot}
                  alt={`${p.name} home page`}
                  width={1280}
                  height={800}
                  sizes="(max-width: 860px) 92vw, 640px"
                />
              </a>
              <div className="about">
                <h3>{p.name}</h3>
                <p className="line">{p.line}</p>
                <p>{p.body}</p>
                <dl>
                  {p.facts.map(([value, label]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="stack">{p.stack}</p>
                <a className="btn solid" href={p.url} {...out}>
                  Visit {p.name}
                </a>
              </div>
            </article>
          ))}
        </section>

        <section className="wrap" id="work">
          <h2>Where I have worked</h2>
          <ol className="timeline">
            {work.map((w) => (
              <li key={w.company}>
                <time>{w.dates}</time>
                <div>
                  <h3>{w.company}</h3>
                  <p className="title">{w.title}</p>
                  <ul>
                    {w.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  {w.links.length > 0 && (
                    <p className="links">
                      {w.links.map(([label, url]) => (
                        <a key={url} href={url} {...out}>
                          {label}
                        </a>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap" id="builds">
          <h2>Other things I have built</h2>
          <ul className="builds">
            {builds.map((b) => (
              <li key={b.name}>
                <h3>
                  {b.url ? (
                    <a href={b.url} {...out}>
                      {b.name}
                    </a>
                  ) : (
                    b.name
                  )}
                </h3>
                <p>{b.text}</p>
                <small>{b.stack}</small>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap" id="toolbox">
          <h2>What I work with</h2>
          <dl className="toolbox">
            {toolbox.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Have something that needs to ship?</h2>
          <a className="mail" href={`mailto:${me.email}`}>
            {me.email}
          </a>
          <div className="actions">
            <CopyEmail email={me.email} />
            <a className="btn ghost" href={me.github} {...out}>
              GitHub
            </a>
            <a className="btn ghost" href={me.linkedin} {...out}>
              LinkedIn
            </a>
          </div>
          <p>
            © {new Date().getFullYear()} {me.name}
          </p>
        </div>
      </footer>
    </>
  );
}
