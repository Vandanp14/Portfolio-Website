import { featuredProjects, type Project } from '../content/portfolio';
import { usePageMeta } from '../lib/seo';
import { withMarkers } from './Marker';
import { PageRows } from './PageRows';
import { ButtonLink, Picture, SectionTitle, TextLink } from './primitives';

export function ProjectDetail({ project }: { project: Project }) {
  usePageMeta({ title: project.title, description: project.tagline, path: `/work/${project.id}` });

  const wide = project.shots.filter((shot) => shot.kind === 'wide');
  const phones = project.shots.filter((shot) => shot.kind === 'phone');
  const [lead, ...moreWide] = wide;
  // A project with only phone shots leads with its first one, so the morph still has a target.
  const phoneLead = lead ? undefined : phones[0];
  const stripPhones = phoneLead ? phones.slice(1) : phones;
  const next = featuredProjects[(featuredProjects.findIndex((item) => item.id === project.id) + 1) % featuredProjects.length];

  return (
    <div className="pd">
      <div className="pd-col pd-top">
        <TextLink to="/work" className="pd-back">
          ← Work
        </TextLink>
        <h1 className="t-section text-[var(--text)]">{project.title}</h1>
        <p className="pd-meta">
          <span className="tabular-nums">{project.year}</span> · {project.stack.join(', ')}
        </p>
        {(project.liveUrl || project.repoUrl || project.liveNote) && (
          <div className="pd-links">
            {project.liveUrl && (
              <ButtonLink href={project.liveUrl} variant="secondary">
                Live site<span aria-hidden="true"> ↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </ButtonLink>
            )}
            {project.repoUrl && (
              <ButtonLink href={project.repoUrl} variant="secondary">
                Source<span aria-hidden="true"> ↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </ButtonLink>
            )}
            {project.liveNote && <p className="pd-note">{project.liveNote}</p>}
          </div>
        )}
      </div>

      {lead && (
        <figure className="pd-wide pd-hero">
          <Picture
            image={lead.src}
            eager
            sizes="(min-width: 1320px) 1280px, 94vw"
            alt={lead.alt}
            className="shot vt-shot"
          />
          <figcaption>{lead.caption}</figcaption>
        </figure>
      )}

      {phoneLead && (
        <figure className="pd-hero pd-hero-phone">
          <Picture
            image={phoneLead.src}
            eager
            sizes="(min-width: 821px) 320px, 72vw"
            alt={phoneLead.alt}
            className="shot shot-phone vt-shot"
          />
          <figcaption>{phoneLead.caption}</figcaption>
        </figure>
      )}

      <div className="pd-col">
        <p className="pd-summary">{project.summary}</p>
      </div>

      <section className="pd-col pd-sec" aria-labelledby="pd-build">
        <SectionTitle id="pd-build">How it works</SectionTitle>
        <ul className="pd-build">
          {project.build.map((item) => (
            <li key={item}>{withMarkers(item)}</li>
          ))}
        </ul>
      </section>

      {moreWide.length > 0 && (
        <section className="pd-sec" aria-label="More screenshots">
          <div className="pd-wide pd-plates">
            {moreWide.map((shot) => (
              <figure key={shot.src.img.src}>
                <Picture image={shot.src} sizes="(min-width: 1320px) 1280px, 94vw" alt={shot.alt} className="shot" />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {stripPhones.length > 0 && (
        <section className="pd-sec" aria-label="Phone screenshots">
          <div className="pstrip-scroll" tabIndex={0} role="region" aria-label={`${project.title} phone screenshots`}>
            <ul className="pstrip-track">
              {stripPhones.map((shot) => (
                <li key={shot.src.img.src}>
                  <Picture
                    image={shot.src}
                    sizes="(min-width: 821px) 300px, 72vw"
                    alt={shot.alt}
                    className="shot shot-phone"
                  />
                  <p>{shot.caption}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="pd-col pd-sec">
        <PageRows rows={[{ label: `Next project: ${next.title}`, to: `/work/${next.id}` }]} />
      </div>
    </div>
  );
}
