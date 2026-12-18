import { useState } from 'react';
import { SectionTitle } from '../primitives';
import { pickableSkills, usesOf, useEntries } from '../../lib/toolUses';

const groups = pickableSkills();
const allNames = [...new Set(useEntries.map((e) => e.name))];

/** Pick a skill and the projects and roles that don't use it dim. */
export function ToolPicker() {
  const [selected, setSelected] = useState('Python');
  const used = new Set(usesOf(selected));

  return (
    <section className="home-sec" aria-labelledby="tools-title">
      <div className="home-head">
        <SectionTitle id="tools-title">Pick a tool, see where I used it</SectionTitle>
      </div>
      <div className="tp">
        <div className="tp-pick">
          {groups.map((g) => (
            <div key={g.group} className="tp-group">
              <h3 className="tp-name">{g.group}</h3>
              <ul className="tp-chips">
                {g.skills.map((skill) => (
                  <li key={skill}>
                    <button
                      type="button"
                      className="tp-chip"
                      aria-pressed={selected === skill}
                      onClick={() => setSelected(skill)}
                    >
                      {skill}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="tp-out">
          <p className="tp-status" role="status">
            {selected}: {used.size} {used.size === 1 ? 'place' : 'places'}
          </p>
          <ul className="tp-rows">
            {allNames.map((name) => (
              <li key={name} className="tp-row" data-on={used.has(name)}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
