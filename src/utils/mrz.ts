import type { PassportProfile } from '../types/passport';

function cleanToken(str: string): string {
  return str
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '<')
    .replace(/^<+|<+$/g, '');
}

export function buildMrzLines(profile: PassportProfile): [string, string] {
  const surname = cleanToken(profile.surname || 'DESIGNER');
  const given = cleanToken(profile.givenNames || profile.displayName || 'PORTFOLIO');
  const rawLine1 = `P<CRE<<${surname}<<${given}`;
  const line1 = rawLine1.padEnd(36, '<').slice(0, 36);

  const code = cleanToken(profile.passportNo || '2026').replace(/</g, '');
  const rawLine2 = `${code}<2026<PORTFOLIO<EDITION`;
  const line2 = rawLine2.padEnd(36, '<').slice(0, 36);

  return [line1, line2];
}

export function downloadResumeSummary(profile: PassportProfile) {
  const lines = [
    `${profile.displayName.toUpperCase()} — ${profile.role}`,
    `${profile.location} | ${profile.email}`,
    `Portfolio Passport No: ${profile.passportNo} (Issued ${profile.issueDate})`,
    '',
    'PROFILE',
    profile.diaryIntro,
    '',
    'SKILLS & TOOLS',
    profile.skills.map((s) => `- ${s.label} (${s.category}): ${s.note}`).join('\n'),
    '',
    'SELECTED PROJECTS',
    ...profile.projects.flatMap((p) => [
      `${p.code} · ${p.title} (${p.season})`,
      `Role: ${p.role} | Deliverables: ${p.deliverables}`,
      `Outcome: ${p.outcome}`,
      `Highlight: ${p.metric}`,
      '',
    ]),
    'TESTIMONIALS',
    ...profile.testimonials.map((t) => `"${t.quote}" — ${t.author}, ${t.role} at ${t.company}`),
    '',
    'LINKS',
    `LinkedIn: ${profile.linkedin}`,
    `GitHub: ${profile.github}`,
    `Dribbble: ${profile.dribbble}`,
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${profile.displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-resume-2026.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
