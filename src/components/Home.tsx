import { useMemo, useState } from 'react';
import {
  RESUME_URL,
  education,
  experience,
  featuredProjects,
  otherProjects,
  profile,
  projectById,
  type Project,
} from '../content/portfolio';
import { pages } from '../lib/routes';
import { usePageMeta } from '../lib/seo';
import { Link } from './Link';
import { Picture, TextLink } from './primitives';
import { ThemeToggle } from './ThemeToggle';

const coverOf = (project: Project) => project.shots.find((shot) => shot.kind === 'wide') ?? project.shots[0];

/** Projects with at least one screenshot, in content order, for the opening strip. */
const stripProjects = featuredProjects.filter((project) => project.shots.length > 0);

/* --- Opening: contact strip with one large print -------------------------------- */

function Opening({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <section className="proofs" aria-labelledby="home-title">
      <nav className="menu" aria-label="Pages">
        {pages.map((page) => (
          <Link key={page.id} to={page.path}>
            {page.label}
          </Link>
        ))}
        <ThemeToggle className="-mr-3" />
      </nav>

      <h1 id="home-title" className="title">
        Vandan Patel
      </h1>
      <p className="context">
        <strong>Software engineer</strong> finishing a computer science degree at SUNY Oswego. This summer I built
        Product Builder&apos;s first API at Fanatics. The rest of the time I build tools I use every day.
      </p>

      <ul className="strip" aria-label="Project screenshots">
        {stripProjects.map((project) => {
          const cover = coverOf(project)!;
          const current = project.id === selected;
          return (
            <li key={project.id} aria-current={current ? 'true' : undefined}>
              {current ? (
                <figure>
                  <Link to={`/work/${project.id}`} aria-label={`${project.title}: open the project`}>
                    <Picture
                      image={cover.src}
                      eager
                      sizes="(min-width: 760px) 60vw, 80vw"
                      alt={cover.alt}
                      className="shot"
                    />
                  </Link>
                  <figcaption>
                    <span className="name">{project.title}</span>
                    <TextLink to={`/work/${project.id}`}>Open project</TextLink>
                    <p className="w-full">{project.tagline}</p>
                  </figcaption>
                </figure>
              ) : (
                <button type="button" onClick={() => onSelect(project.id)} aria-label={`Show ${project.title}`}>
                  <Picture
                    image={cover.src}
                    eager
                    sizes="(min-width: 760px) 12vw, 20vw"
                    alt=""
                    className="shot"
                  />
                  <span className="label">{project.title}</span>
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* --- Projects: list beside a preview that follows the pointer or focus ---------- */

function Projects({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const project = projectById(selected) ?? featuredProjects[0];
  const cover = coverOf(project);

  return (
    <section className="s-projects" aria-labelledby="home-projects">
      <h2 id="home-projects" className="heading">
        Projects
      </h2>
      <ul className="records">
        {featuredProjects.map((item) => (
          <li key={item.id} onPointerEnter={() => onSelect(item.id)} onFocus={() => onSelect(item.id)}>
            <Link to={`/work/${item.id}`}>
              <span className="block" data-on={item.id === project.id}>
                <span className="t">{item.title}</span>
              </span>
              <span className="y">{item.year}</span>
              <span className="d">{item.tagline}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="work" aria-hidden="true">
        {cover ? (
          <Picture key={project.id} image={cover.src} sizes="(min-width: 760px) 45vw, 1px" alt="" className="shot" />
        ) : (
          <div className="placeholder">
            <p>{project.liveNote ?? 'A personal tool with no screenshots yet.'}</p>
          </div>
        )}
        <p className="caption">{cover ? cover.caption : project.title}</p>
      </div>
    </section>
  );
}

/* --- Pair: Oswego Dining, one view held and one swapped ------------------------- */

function Pair() {
  const dining = projectById('oswego-dining')!;
  const [held, ...rest] = dining.shots.filter((shot) => shot.kind === 'wide');
  const [shown, setShown] = useState(0);
  const other = rest[shown];

  return (
    <section className="s-pair" aria-labelledby="home-pair">
      <h2 id="home-pair" className="heading">
        Dining menus, ranked by protein
      </h2>
      <figure className="work">
        <Picture image={held.src} sizes="(min-width: 760px) 45vw, 100vw" alt={held.alt} className="shot" />
      </figure>
      <p className="context">
        Left, the menu by station as the dining hall lists it. Right, the same food sorted so I can find a plate with
        the most protein for the calories.
      </p>
      <figure className="other">
        <Picture key={other.caption} image={other.src} sizes="(min-width: 760px) 45vw, 100vw" alt={other.alt} className="shot" />
      </figure>
      <p className="second">
        {other.caption}. Nutrition totals are recomputed from stored data, never taken from the model.
      </p>
      <div className="action flex flex-wrap items-center justify-between gap-4">
        <div className="swap" role="group" aria-label="Right-hand view">
          {rest.map((shot, index) => (
            <button key={shot.caption} type="button" aria-pressed={index === shown} onClick={() => setShown(index)}>
              <Picture image={shot.src} sizes="64px" alt="" />
              {shot.caption}
            </button>
          ))}
        </div>
        <p className="flex flex-wrap gap-x-6">
          <TextLink to="/work/oswego-dining">How it works</TextLink>
          {dining.liveUrl && (
            <TextLink href={dining.liveUrl}>
              Live site<span aria-hidden="true"> ↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </TextLink>
          )}
        </p>
      </div>
    </section>
  );
}

/* --- Crop: Evenly's "Who owes whom", located on the full screen ----------------- */

// The panel sits at x 1228–1560, y 722–1000 of the 1600×1000 screenshot.
const CROP = { x: 1228, y: 722, w: 332, h: 278, W: 1600, H: 1000 };

function Crop() {
  const evenly = projectById('evenly')!;
  const shot = evenly.shots[0];
  const [whole, setWhole] = useState(false);
  const style = {
    '--crop-ratio': `${CROP.w} / ${CROP.h}`,
    '--crop-w': `${(CROP.W / CROP.w) * 100}%`,
    '--crop-x': `${(-CROP.x / CROP.w) * 100}%`,
    '--crop-y': `${(-CROP.y / CROP.h) * 100}%`,
  } as React.CSSProperties;

  return (
    <section className="s-crop" aria-labelledby="home-crop">
      <h2 id="home-crop" className="heading">
        Trip costs that always add up
      </h2>
      <figure className="work">
        <div className="crop" style={style} data-whole={whole}>
          <Picture image={shot.src} sizes="(min-width: 760px) 60vw, 100vw" alt={shot.alt} />
        </div>
      </figure>
      <div className="context">
        <p>
          I built Evenly for a Thanksgiving trip to Utah with friends. Money is stored as whole cents and split by
          largest remainder, so nobody is ever a cent short. The screenshots use sample data.
        </p>
        <p className="flex flex-wrap gap-x-6">
          <button type="button" className="text-button" aria-pressed={whole} onClick={() => setWhole((value) => !value)}>
            {whole ? 'Show the detail' : 'Show the whole screen'}
          </button>
          <TextLink to="/work/evenly" className="inline-flex min-h-[44px] items-center">
            How it works
          </TextLink>
        </p>
      </div>
      <figure className="locator" aria-hidden="true">
        <span className="locator-frame">
          <Picture image={shot.src} sizes="200px" alt="" className="shot" />
          {!whole && (
            <span
              className="box"
              style={{
                left: `${(CROP.x / CROP.W) * 100}%`,
                top: `${(CROP.y / CROP.H) * 100}%`,
                width: `${(CROP.w / CROP.W) * 100}%`,
                height: `${(CROP.h / CROP.H) * 100}%`,
              }}
            />
          )}
        </span>
        <figcaption className="caption">Where the detail sits</figcaption>
      </figure>
    </section>
  );
}

/* --- Phones: a second run at a smaller scale ------------------------------------ */

const phoneShots = featuredProjects.flatMap((project) =>
  project.shots.filter((shot) => shot.kind === 'phone').map((shot) => ({ project, shot })),
);

function Phones() {
  return (
    <section className="s-phones" aria-labelledby="home-phones">
      <h2 id="home-phones" className="heading">
        Most of these get used on a phone
      </h2>
      <div className="work">
        <ul className="phones" aria-label="Phone screenshots">
          {phoneShots.map(({ project, shot }) => (
            <li key={shot.src.img.src}>
              <Link to={`/work/${project.id}`}>
                <Picture image={shot.src} sizes="13rem" alt={shot.alt} className="shot" />
                <p className="p">
                  {project.title}
                  <span>{shot.caption}</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --- Index: every project by name ----------------------------------------------- */

function Index() {
  return (
    <section className="s-index" aria-labelledby="home-index">
      <h2 id="home-index" className="heading">
        Smaller things I&apos;ve built
      </h2>
      <div className="records">
        <table className="index-table">
          <thead>
            <tr>
              <th scope="col">Project</th>
              <th scope="col" className="n">
                What it is
              </th>
              <th scope="col" className="s">
                Built with
              </th>
              <th scope="col" className="y">
                Year
              </th>
            </tr>
          </thead>
          <tbody>
            {otherProjects.map((project) => (
              <tr key={project.id}>
                <td>
                  {project.url ? (
                    <TextLink href={project.url}>
                      {project.title}
                      <span aria-hidden="true"> ↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </TextLink>
                  ) : (
                    project.title
                  )}
                </td>
                <td className="n">{project.blurb}</td>
                <td className="s">{project.stack.slice(0, 3).join(', ')}</td>
                <td className="y">{project.year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* --- Experience ----------------------------------------------------------------- */

function Role() {
  const [fanatics, ...earlier] = experience;
  return (
    <section className="s-role" aria-labelledby="home-role">
      <h2 id="home-role" className="heading">
        Experience
      </h2>
      {fanatics.photo && (
        <figure className="photo">
          <Picture
            image={fanatics.photo.src}
            sizes="(min-width: 760px) 30vw, 100vw"
            alt={fanatics.photo.alt}
            className="shot"
          />
          <figcaption className="caption">{fanatics.photo.caption}</figcaption>
        </figure>
      )}
      <div className="context">
        <p>
          At Fanatics I was a software engineering intern from June to August 2026. I built Product Builder&apos;s
          first API and an AI assistant that answers questions about its trading-card data from Slack.
        </p>
        <p className="text-[var(--text-2)]">
          It shipped 3 features to production in 8 weeks, in Elixir and Phoenix, with AWS Bedrock and MCP.
        </p>
        <p>
          <TextLink to="/experience">All experience</TextLink>
        </p>
      </div>
      <ul className="records">
        {earlier.map((role) => (
          <li key={role.company}>
            <span>{role.company}</span>
            <span className="p">{role.period}</span>
            <span className="r">{role.title}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* --- Tools: pick one, see where it was used ------------------------------------- */

type Use = { name: string; where: string; to?: string };

const baseTool = (tool: string) => tool.replace(/\s+\d+$/, '');

function useToolIndex() {
  return useMemo(() => {
    const uses = new Map<string, Use[]>();
    const add = (tool: string, use: Use) => {
      const key = baseTool(tool);
      const list = uses.get(key) ?? [];
      if (!list.some((item) => item.name === use.name)) list.push(use);
      uses.set(key, list);
    };
    experience.forEach((role) =>
      role.stack.forEach((tool) => add(tool, { name: role.company, where: role.title, to: '/experience' })),
    );
    featuredProjects.forEach((project) =>
      project.stack.forEach((tool) => add(tool, { name: project.title, where: `Project, ${project.year}`, to: `/work/${project.id}` })),
    );
    otherProjects.forEach((project) =>
      project.stack.forEach((tool) => add(tool, { name: project.title, where: `Project, ${project.year}` })),
    );
    const tools = [...uses.entries()]
      .filter(([, list]) => list.length >= 2)
      .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
      .slice(0, 16)
      .map(([tool]) => tool);
    return { uses, tools };
  }, []);
}

function Tools() {
  const { uses, tools } = useToolIndex();
  const [tool, setTool] = useState(tools[0]);
  const list = uses.get(tool) ?? [];

  return (
    <section className="s-tools" aria-labelledby="home-tools">
      <h2 id="home-tools" className="heading">
        Where I&apos;ve used what
      </h2>
      <p className="context">
        {education.degree}, SUNY Oswego, {education.graduation.toLowerCase()}. Pick a tool to see the jobs and
        projects I used it in.
      </p>
      <div className="work" aria-live="polite">
        <p className="mb-2 font-[560]">
          {tool}, {list.length} {list.length === 1 ? 'place' : 'places'}
        </p>
        <ul>
          {list.map((use) => (
            <li key={use.name}>
              {use.to ? <TextLink to={use.to}>{use.name}</TextLink> : <span>{use.name}</span>}
              <span className="k">{use.where}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="action">
        <div className="tools" role="group" aria-label="Tools">
          {tools.map((name) => (
            <button key={name} type="button" aria-pressed={name === tool} onClick={() => setTool(name)}>
              {name}
            </button>
          ))}
        </div>
        <p className="mt-4">
          <TextLink to="/about">Education and all tools</TextLink>
        </p>
      </div>
    </section>
  );
}

/* --- Contact -------------------------------------------------------------------- */

function Enquiry() {
  return (
    <section className="s-contact" aria-labelledby="home-contact">
      <h2 id="home-contact" className="heading">
        Get in touch
      </h2>
      <p className="context">
        I graduate in December 2026. Email is the fastest way to reach me, and the contact form works too.
      </p>
      <div className="action">
        <a className="button-ink" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <TextLink to={RESUME_URL}>Résumé</TextLink>
        <TextLink to="/contact">Contact form</TextLink>
        <TextLink href={profile.linkedin}>LinkedIn</TextLink>
        <TextLink href={profile.github}>GitHub</TextLink>
      </div>
    </section>
  );
}

export function Home() {
  usePageMeta({ title: `${profile.name} | ${profile.role}`, exactTitle: true, path: '/' });
  // One selected project, shared by the opening strip and the project list.
  const [selected, setSelected] = useState('oswego-dining');

  return (
    <>
      <Opening selected={selected} onSelect={setSelected} />
      <div className="flow">
        <Projects selected={selected} onSelect={setSelected} />
        <Pair />
        <Crop />
        <Phones />
        <Index />
        <Role />
        <Tools />
        <Enquiry />
      </div>
    </>
  );
}
