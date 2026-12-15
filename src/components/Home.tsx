import { experience, profile, projectById, type Project } from '../content/portfolio';
import { usePageMeta } from '../lib/seo';
import { Link } from './Link';
import { Picture, SiteShell, TextLink } from './primitives';

const selections = [
  {
    project: projectById('mfp-coach')!,
    description: 'Health data from Apple Watch, MyFitnessPal and Strong, turned into a plan for the day.',
    decision: 'Imports are idempotent: re-running a sync never double-counts a day. Readiness and nutrition targets are computed before AI sees the data.',
    shot: 0,
  },
  {
    project: projectById('oswego-dining')!,
    description: 'A better answer to “what should I eat?” using today’s campus dining menus.',
    decision: 'AI plate suggestions are checked against real menu items. Nutrition totals are recomputed from stored data.',
    shot: 1,
  },
  {
    project: projectById('evenly')!,
    description: 'Shared expenses for a trip with friends, down to the last cent.',
    decision: 'Integer cents and stable remainder handling keep every split exact. Retried saves cannot duplicate an expense.',
    shot: 0,
  },
];

function SelectedProject({
  project, description, decision, shot, featured = false,
}: {
  project: Project;
  description: string;
  decision: string;
  shot: number;
  featured?: boolean;
}) {
  const cover = project.shots[shot];
  return (
    <article className={`selected-project ${featured ? 'featured-project' : ''}`}>
      <Link to={`/work/${project.id}`} className="project-link" aria-label={`View ${project.title} project`}>
        {cover && (
          <div className={`project-media project-media-${project.id}`}>
            <Picture
              image={cover.src}
              sizes={featured ? '(min-width: 1100px) 680px, (min-width: 768px) 55vw, calc(100vw - 40px)' : '(min-width: 1280px) 570px, (min-width: 768px) 46vw, calc(100vw - 40px)'}
              alt={cover.alt}
              eager={featured}
              className="project-image"
            />
          </div>
        )}
        <div className="project-copy">
          <div className="project-heading">
            <h3>{project.title}</h3>
            <span className="project-open" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 19 19 5M5 5h14v14" /></svg>
            </span>
          </div>
          <p className="project-description">{description}</p>
          <p className="project-decision">{decision}</p>
          <span className="project-cta">View project</span>
        </div>
      </Link>
    </article>
  );
}

export function Home() {
  usePageMeta({ title: `${profile.name} | ${profile.role}`, exactTitle: true, path: '/' });
  const fanatics = experience.find((role) => role.company === 'Fanatics')!;

  return (
    <div className="home-page">
      <section className="home-intro" aria-labelledby="home-title">
        <SiteShell>
          <div className="intro-grid">
            <h1 id="home-title">Software built around real life.</h1>
            <div className="intro-copy">
              <p>I’m Vandan, a software engineer building products, backend systems and applied AI.</p>
              <p>Previously at Fanatics, where I built Product Builder’s first API and a Slack AI assistant.</p>
              <div className="intro-actions">
                <Link to="/work" className="action-link">View my work</Link>
                <Link to="/resume" className="quiet-link">View résumé</Link>
              </div>
            </div>
          </div>
          <div className="intro-facts">
            <span>{profile.location}</span>
            <span>B.S. Computer Science, SUNY Oswego <span className="graduation">Graduating December 2026</span></span>
          </div>
        </SiteShell>
      </section>

      <SiteShell>
        <section className="selected-work" aria-labelledby="home-projects">
          <div className="section-heading">
            <div>
              <h2 id="home-projects">Selected work</h2>
            </div>
            <TextLink to="/work">All projects</TextLink>
          </div>
          <SelectedProject {...selections[0]} featured />
          <div className="project-pair">
            {selections.slice(1).map((selection) => <SelectedProject key={selection.project.id} {...selection} />)}
          </div>
        </section>

        <section className="home-experience" aria-labelledby="home-experience">
          <div className="experience-photo">
            {fanatics.photo && <Picture image={fanatics.photo.src} sizes="(min-width: 1280px) 510px, (min-width: 768px) 42vw, calc(100vw - 40px)" alt={fanatics.photo.alt} />}
          </div>
          <div className="experience-copy">
            <h2 id="home-experience">Engineering at Fanatics</h2>
            <p className="experience-role">{fanatics.title} <span>{fanatics.period}</span></p>
            <p>I worked on Product Builder, the system used to configure trading-card products for manufacturing.</p>
            <p>My first API made its data available through five read-only endpoints. A Slack assistant gave people a way to ask questions about that data in plain English.</p>
            <p className="experience-detail">A query handling legacy ULIDs, UUIDs and roster entities recovered 36.5% of under-reported card data.</p>
            <TextLink to="/experience">Read about my experience</TextLink>
          </div>
        </section>
      </SiteShell>
    </div>
  );
}
