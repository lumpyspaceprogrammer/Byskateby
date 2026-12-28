export type DiaryTheme = 'coquette' | 'y2k' | 'stationery';

export type InkColor = 'berry' | 'sage' | 'honey' | 'espresso';

export interface ProjectDestination {
  id: string;
  code: string;
  stampLabel: string;
  season: string;
  title: string;
  role: string;
  deliverables: string;
  challenge: string;
  process: string;
  outcome: string;
  metric: string;
  marginNote: string;
  caption: string;
  imageUrl: string;
  linkUrl: string;
  linkLabel: string;
}

export interface SkillStamp {
  id: string;
  label: string;
  sublabel: string;
  category: string;
  note: string;
  shape: 'oval' | 'scallop' | 'star' | 'heart' | 'ticket';
  color: InkColor;
  rotation: number;
}

export interface TestimonialNote {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  tint: string;
  rotation: number;
}

export interface VisitorStamp {
  id: string;
  xPct: number;
  yPct: number;
  color: InkColor;
  rotation: number;
  date: string;
  label: string;
}

export interface PassportProfile {
  surname: string;
  givenNames: string;
  displayName: string;
  role: string;
  location: string;
  email: string;
  issueDate: string;
  expiryDate: string;
  passportNo: string;
  studioName: string;
  portraitUrl: string;
  portraitCaption: string;
  diaryIntro: string;
  signature: string;
  linkedin: string;
  github: string;
  dribbble: string;
  funFacts: string[];
  projects: ProjectDestination[];
  skills: SkillStamp[];
  testimonials: TestimonialNote[];
}

export const INK_HEX: Record<InkColor, string> = {
  berry: '#d9489c',
  sage: '#6A30FE',
  honey: '#9F4CFD',
  espresso: '#27272B',
};

export const THEME_META: Record<DiaryTheme, { name: string; swatch: string }> = {
  coquette: { name: 'Violet Pastel', swatch: '#9F4CFD' },
  y2k: { name: 'Pink Carnation', swatch: '#FB89CC' },
  stationery: { name: 'Shadow Grey', swatch: '#27272B' },
};
