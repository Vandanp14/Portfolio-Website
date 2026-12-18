import { describe, expect, it } from 'vitest';
import { pickableSkills, usesOf } from './toolUses';

describe('toolUses', () => {
  it('finds where a skill was used', () => {
    expect(usesOf('Elixir')).toEqual(['Fanatics']);
    expect(usesOf('React')).toEqual(
      expect.arrayContaining(['Evenly', 'Centro Oswego Live', 'SUNY Oswego Facilities Services']),
    );
  });

  it('ignores case and returns nothing for unknown skills', () => {
    expect(usesOf('react')).toEqual(usesOf('React'));
    expect(usesOf('Nonexistent')).toEqual([]);
  });

  it('only offers skills that are used somewhere', () => {
    for (const g of pickableSkills()) {
      expect(g.skills.length).toBeGreaterThan(0);
      for (const s of g.skills) expect(usesOf(s).length).toBeGreaterThan(0);
    }
  });
});
