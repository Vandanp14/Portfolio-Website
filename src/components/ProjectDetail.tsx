import { featuredProjects, type Project, type ProjectShot } from '../content/portfolio';
import { usePageMeta } from '../lib/seo';
import { Meta, Picture, TextLink } from './primitives';

function Shot({ shot, sizes, eager = false }: { shot: ProjectShot; sizes: string; eager?: boolean }) {
  return (
    <figure className="case-shot">
      <Picture image={shot.src} eager={eager} sizes={sizes} alt={shot.alt} />
      <figcaption className="t-meta">
        {shot.caption}
        {shot.kind === 'wide' && (
          <a className="text-link" href={shot.src.img.src} target="_blank" rel="noopener noreferrer">
            Open full size <span className="sr-only">({shot.caption}, opens in a new tab)</span>
          </a>
        )}
      </figcaption>
    </figure>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  usePageMeta({ title: project.title, description: project.tagline, path: `/work/${project.id}` });

  const wide = project.shots.filter((shot) => shot.kind === 'wide');
  const phones = project.shots.filter((shot) => shot.kind === 'phone');
  const lead = wide.find((shot) => shot.caption === project.feature?.caption) ?? wide[0];
  const moreWide = wide.filter((shot) => shot !== lead);
  const next = featuredProjects[(featuredProjects.findIndex((item) => item.id === project.id) + 1) % featuredProjects.length];

  return (
    <article className="portfolio case-page">
      <TextLink to="/work" className="case-back">← All work</TextLink>
      <header className="case-intro">
        <div>
          <h1>{project.title}</h1>
          <p className="case-lead">{project.tagline}</p>
          {(project.liveUrl || project.repoUrl) && (
            <div className="portfolio-links">
              {project.liveUrl && (
                <TextLink href={project.liveUrl}>
                  Live site <span className="ml-1" aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </TextLink>
              )}
              {project.repoUrl && (
                <TextLink href={project.repoUrl}>
                  Source <span className="ml-1" aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </TextLink>
              )}
            </div>
          )}
          {project.liveNote && <Meta className="mt-2">{project.liveNote}</Meta>}
        </div>
        <div className="case-overview">
          <Meta className="tabular-nums">{project.year}</Meta>
          <p>{project.summary}</p>
        </div>
      </header>

      {lead && <Shot shot={lead} eager sizes="(min-width: 1184px) 1056px, 90vw" />}

      <section className="case-engineering" aria-labelledby="case-decisions">
        <div>
          <h2 id="case-decisions">How it works</h2>
          {project.feature && <p className="case-lead">{project.feature.decision}</p>}
          <dl className="case-stack">
            <dt className="t-meta">Stack</dt>
            <dd>{project.stack.join(', ')}</dd>
          </dl>
        </div>
        <ul className="case-decisions text-[var(--text-2)]">
          {project.build.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      {(moreWide.length > 0 || phones.length > 0) && (
        <section className="case-gallery" aria-labelledby="case-screenshots">
          <h2 id="case-screenshots">Screenshots</h2>
          {moreWide.length > 0 && (
            <div className="grid items-start gap-6 sm:grid-cols-2">
              {moreWide.map((shot) => (
                <Shot key={shot.src.img.src} shot={shot} sizes="(min-width: 1184px) 516px, (min-width: 640px) 45vw, 90vw" />
              ))}
            </div>
          )}
          {phones.length > 0 && (
            <div className={`grid grid-cols-2 items-start gap-6 ${phones.length >= 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
              {phones.map((shot) => (
                <Shot key={shot.src.img.src} shot={shot} sizes={`(min-width: 1184px) ${phones.length >= 4 ? 246 : 336}px, (min-width: 640px) ${phones.length >= 4 ? 24 : 30}vw, 45vw`} />
              ))}
            </div>
          )}
        </section>
      )}

      <footer className="case-next">
        <p className="t-meta">Next project</p>
        <TextLink to={`/work/${next.id}`}>{next.title} <span aria-hidden="true">→</span></TextLink>
      </footer>
    </article>
  );
}
