import { experience, featuredProjects, otherProjects, skillGroups } from '../content/portfolio';

type Entry = { name: string; stack: string[] };

/** Every place a tool can be used, in the order the picker lists them. */
export const useEntries: Entry[] = [
  ...featuredProjects.map((p) => ({ name: p.title, stack: p.stack })),
  ...experience.map((r) => ({ name: r.company, stack: r.stack })),
  ...otherProjects.map((p) => ({ name: p.title, stack: p.stack })),
];

/** "React 19" counts as React, "Next.js 16" as Next.js. */
function matches(stack: string[], skill: string) {
  const s = skill.toLowerCase();
  return stack.some((item) => {
    const t = item.toLowerCase();
    return t === s || t.startsWith(`${s} `);
  });
}

/** Names of the projects and roles that list this skill in their stack. */
export function usesOf(skill: string): string[] {
  return useEntries.filter((e) => matches(e.stack, skill)).map((e) => e.name);
}

/** Skill groups with only the skills that something uses; empty groups are dropped. */
export function pickableSkills(): { group: string; skills: string[] }[] {
  return skillGroups
    .map((g) => ({ group: g.title, skills: g.skills.filter((s) => usesOf(s).length > 0) }))
    .filter((g) => g.skills.length > 0);
}

/** Skills from skillGroups that no project or role lists, so the picker cannot show them. */
export function unusedSkills(): string[] {
  const picked = new Set(pickableSkills().flatMap((g) => g.skills));
  return skillGroups.flatMap((g) => g.skills).filter((s) => !picked.has(s));
}
