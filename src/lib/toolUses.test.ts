import { describe, expect, it } from 'vitest';
import { pickableSkills, unusedSkills, usesOf } from './toolUses';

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

describe('unusedSkills', () => {
  it('lists skills nothing uses, and none that usesOf finds', () => {
    const list = unusedSkills();
    expect(list).toContain('Go');
    for (const s of list) expect(usesOf(s)).toEqual([]);
  });
});
