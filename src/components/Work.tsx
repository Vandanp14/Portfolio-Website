import { featuredProjects } from '../content/portfolio';
import { Link } from './Link';
import { SectionTitle } from './primitives';
import { SmallProjects } from './home/SmallProjects';
import { WorkPlates } from './home/WorkPlates';

/** /work: browse by name, then the plates, then the smaller projects. */
export function Work() {
  return (
    <>
      <nav className="wi" aria-label="Projects by name">
        <ul>
          {featuredProjects.map((project) => (
            <li key={project.id}>
              <Link to={`/work/${project.id}`} className="wi-row">
                <span className="wi-in">
                  <span className="wi-title">{project.title}</span>
                  <span className="wi-tag">{project.tagline}</span>
                </span>
                <span className="wi-year">{project.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="plates-section" aria-labelledby="work-plates-title">
        <div className="pg-w">
          <SectionTitle id="work-plates-title">Selected work</SectionTitle>
          <WorkPlates projects={featuredProjects} />
        </div>
      </section>

      <SmallProjects />
    </>
  );
}
