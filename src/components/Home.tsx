import { experience, featuredProjects, profile } from '../content/portfolio';
import { usePageMeta } from '../lib/seo';
import { Link } from './Link';
import { Picture, TextLink } from './primitives';

const selectedWork = [
  {
    id: 'oswego-dining',
    caption: 'Items ranked by protein per calorie',
    decision: 'The menu importer saves its place, so it can pick up where it left off after hitting Apps Script’s time limit.',
  },
  {
    id: 'centro',
    caption: 'Arrivals for a stop',
    decision: 'I cache arrival predictions for 12 seconds and stop lists for up to an hour. The bus moves constantly. The stops don’t.',
  },
  {
    id: 'evenly',
    caption: "A group’s balance and who owes whom",
    decision: 'After a trip to Utah, I built a way to split the bill down to the cent. If three people share a $10 charge, one pays $3.34 and two pay $3.33.',
  },
];
const fanatics = experience.find((role) => role.company === 'Fanatics');
const requestPath = ['Slack', 'Internal router', 'Elixir on Bedrock AgentCore', 'Phoenix API'];

export function Home() {
  usePageMeta({ title: `${profile.name} | ${profile.role}`, exactTitle: true, path: '/' });

  return (
    <div className="portfolio">
      <header className="portfolio-intro">
        <div>
          <h1>{profile.name}</h1>
          <p className="portfolio-role">{profile.role} in {profile.location}</p>
        </div>
        <p className="portfolio-lead">
          I built the first API for Fanatics’ Product Builder. In Oswego, I built tools to check
          today’s dining hall menu and catch the next bus.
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
            <p>The API’s repository rejects writes at compile time.</p>
            <dl className="portfolio-measurements">
              <div><dt>Staging records</dt><dd>82,000+</dd></div>
              <div><dt>Slowest query before tuning</dt><dd>37 ms</dd></div>
            </dl>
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
              {requestPath.map((step) => <li key={step}><span>{step}</span></li>)}
            </ol>
          </figure>
        </section>
      )}

      <section id="selected-work" className="portfolio-work" aria-labelledby="work-heading">
        <div className="portfolio-section-head">
          <h2 id="work-heading">Selected projects</h2>
          <TextLink to="/work">All projects</TextLink>
        </div>
        <div className="portfolio-projects">
          {selectedWork.map(({ id, caption, decision }, index) => {
            const project = featuredProjects.find((item) => item.id === id);
            if (!project) return null;
            const cover = project.shots.find((shot) => shot.caption === caption)
              ?? project.shots.find((shot) => shot.kind === 'wide');
            return (
              <article key={project.id} className="portfolio-project">
                <div className="portfolio-project-copy">
                  <h3><Link to={`/work/${project.id}`} className="text-link">{project.title}</Link></h3>
                  <p>{project.tagline}</p>
                  <p>{decision}</p>
                </div>
                {cover && (
                  <figure>
                    <Picture
                      image={cover.src}
                      sizes={`(min-width: 1184px) ${index === 0 ? 660 : 510}px, (min-width: 820px) ${index === 0 ? 56 : 42}vw, 100vw`}
                      alt={cover.alt}
                    />
                    <figcaption className="portfolio-meta">{cover.caption}</figcaption>
                  </figure>
                )}
              </article>
            );
          })}
        </div>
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
