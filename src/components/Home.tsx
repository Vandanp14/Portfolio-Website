import { experience, featuredProjects, profile } from '../content/portfolio';
import { usePageMeta } from '../lib/seo';
import { Picture, TextLink } from './primitives';

const selectedWork = [
  { id: 'oswego-dining', decision: 'The menu import can stop at its execution limit and pick up where it left off.' },
  { id: 'centro', decision: 'Arrival predictions refresh more often than stop lists, so the app keeps live data fresh without refetching the route network.' },
  { id: 'evenly', decision: 'Expenses are split in whole cents, so everyone’s share adds up to the bill.' },
];
const fanatics = experience.find((role) => role.company === 'Fanatics');
const requestPath = ['Slack', 'Internal router', 'Elixir on Bedrock AgentCore', 'Phoenix API'];

export function Home() {
  usePageMeta({ title: `${profile.name} | ${profile.role}`, exactTitle: true, path: '/' });

  return (
    <div className="portfolio">
      <header className="portfolio-intro">
        <p className="portfolio-meta">{profile.role} · {profile.location}</p>
        <h1>{profile.name}</h1>
        <p className="portfolio-lead">
          I built the first API for Fanatics’ Product Builder. At SUNY Oswego, I study computer science
          and build tools for things I do every day, like checking the bus or finding lunch.
        </p>
        <div className="portfolio-links">
          <a className="text-link" href="#selected-work">Selected work</a>
          <TextLink to="/resume">Résumé</TextLink>
        </div>
      </header>

      {fanatics && (
        <section className="portfolio-feature" aria-labelledby="fanatics-heading">
          <div className="portfolio-feature-copy">
            <p className="portfolio-meta">Fanatics · Engineering internship, summer 2026</p>
            <h2 id="fanatics-heading">Product specs from Slack</h2>
            <p>
              I built five read-only endpoints for Product Builder, the app Fanatics uses to
              configure trading cards for manufacturing. An assistant in Slack uses those
              endpoints to answer questions about product specs.
            </p>
            <p>
              The API’s repository rejects writes at compile time. In staging with more than
              82,000 records, the slowest query took 37 ms before tuning.
            </p>
            <TextLink to="/experience">More about the internship</TextLink>
          </div>
          {fanatics.photo && (
            <Picture
              image={fanatics.photo.src}
              sizes="(min-width: 960px) 560px, 100vw"
              alt={fanatics.photo.alt}
              eager
              className="portfolio-feature-photo"
            />
          )}
          <figure className="portfolio-flow">
            <figcaption className="portfolio-meta">How a request reaches Product Builder</figcaption>
            <ol>
              {requestPath.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </figure>
        </section>
      )}

      <section id="selected-work" className="portfolio-work" aria-labelledby="work-heading">
        <h2 id="work-heading">Selected projects</h2>
        {selectedWork.map(({ id, decision }) => {
          const project = featuredProjects.find((item) => item.id === id);
          if (!project) return null;
          const cover = project.shots.find((shot) => shot.kind === 'wide');
          return (
            <article key={project.id} className="portfolio-project">
              <div className="portfolio-project-copy">
                <h3>{project.title}</h3>
                <p>{project.tagline}</p>
                <p>{decision}</p>
                <TextLink to={`/work/${project.id}`}>How I built {project.title}</TextLink>
              </div>
              {cover && (
                <figure>
                  <Picture image={cover.src} sizes="(min-width: 960px) 640px, 100vw" alt={cover.alt} />
                  <figcaption className="portfolio-meta">{cover.caption}</figcaption>
                </figure>
              )}
            </article>
          );
        })}
        <TextLink to="/work">All projects</TextLink>
      </section>

      <section className="portfolio-contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Get in touch</h2>
        <div className="portfolio-links">
          <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
          <TextLink href={profile.github}>GitHub</TextLink>
          <TextLink href={profile.linkedin}>LinkedIn</TextLink>
        </div>
      </section>
    </div>
  );
}
