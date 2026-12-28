export interface BlogEntry {
  id: string;
  title: string;
  date: string;
  platform: string;
  summary: string;
  body: string[];
  externalUrl?: string;
}

export const BLOG_POSTS_PER_PAGE = 4;

// Pre-populated entries (2 pages × 4 entries per page = 8 entries).
// Swap in your exact DEV.to URLs via `externalUrl` whenever you're ready.
export const BLOG_ENTRIES: BlogEntry[] = [
  // Page 1 — Newer
  {
    id: 'call-for-peace-pt-2',
    title: 'A Call for Peace — Part 2',
    date: 'NOV 2026',
    platform: 'DEV.to',
    summary:
      'Continuing the essay on calmer software, generous defaults, and designing online spaces that lower the volume.',
    body: [
      'When we talk about peaceful software, it rarely means stripping away personality. It means letting tools stop shouting for attention every three seconds.',
      'In Part 2, I unpack three small patterns I keep returning to: gentle progress feedback, forgiving undo paths, and interfaces that feel like objects sitting quietly on your desk until you reach for them.',
      'Read the ongoing series and essays via DEV.to or reach out at hello@byskate.com to continue the conversation.',
    ],
  },
  {
    id: 'call-for-peace-pt-1',
    title: 'A Call for Peace — Part 1',
    date: 'OCT 2026',
    platform: 'DEV.to',
    summary:
      'Why everyday apps feel so exhausting—and the humane, craft-first choices that make digital rooms feel kind again.',
    body: [
      'Most of us open twenty browser tabs before breakfast and wonder why our brains hum like a fluorescent bulb by noon.',
      'Part 1 lays out the starting premise behind my studio notes: thoughtful hierarchy, warm contrast, and honest copy can turn routine workflows into calm moments instead of friction.',
      'The best digital tools leave you feeling a little steadier than when you opened them.',
    ],
  },
  {
    id: 'parametric-patterns-1to1',
    title: 'Why Patterns Should Print at 1:1',
    date: 'SEP 2026',
    platform: 'Field Note',
    summary:
      'Turning a folded paper pleated skirt sloper into clean SVG geometry with intact red dart and seam allowance guides.',
    body: [
      'The trickiest part of browser-based garment CAD is never the curves; it is making sure the printed PDF calibration square measures a true inch on an impatient home printer.',
      'Keeping seam allowances dashed in red and live waist-to-length ratios readable turns a technical pattern envelope into something you can genuinely draft and cut with confidence.',
    ],
  },
  {
    id: 'zero-anxiety-cli',
    title: 'Building Zero-Anxiety CLI Guides',
    date: 'AUG 2026',
    platform: 'Field Note',
    summary:
      'Translating bash flags into cozy, plain-English kitchen metaphors for visual makers opening the terminal.',
    body: [
      'Nobody actually dislikes the terminal; people dislike feeling like one typo will erase an afternoon of creative work.',
      'Pairing real flags like ls, grep, and chmod with everyday analogies dissolves that hesitation fast—and makes learning systems feel welcoming.',
    ],
  },

  // Page 2 — Older
  {
    id: 'tactile-web-objects',
    title: 'Notes on Tactile Web Objects',
    date: 'JUL 2026',
    platform: 'Field Note',
    summary:
      'Paper edges, soft desk shadows, and quiet click sounds that make a portfolio feel like something you can pick up.',
    body: [
      'A tiny drop shadow tilted by two degrees can communicate more warmth and invitation than a full-width hero banner ever will.',
      'When digital artifacts borrow cues from physical stationery—spiral coils, crinkled thermal receipts, acrylic charms—navigation becomes intuitive without instructions.',
    ],
  },
  {
    id: 'merx-split-pay-sketch',
    title: 'Inside the MERX Split-Pay Sketch',
    date: 'JUN 2026',
    platform: 'Field Note',
    summary:
      'Early napkin diagrams for maker collectives routing royalties automatically the moment a zine or pattern drops.',
    body: [
      'Creative collaborations rarely fall apart over taste; they stall over messy spreadsheets and late invoices.',
      'Designing transparent split-pay rails lets small collectives share credit and payouts calmly from the very first release.',
    ],
  },
  {
    id: 'keeping-git-human',
    title: 'Keeping Git Human',
    date: 'MAY 2026',
    platform: 'Field Note',
    summary:
      'Five calm single-verb actions from GitHubby that replace ninety percent of intimidating Git jargon.',
    body: [
      'Version control is just a neat stack of dated diary drafts. Once you frame commits as bookmarks instead of landmines, confidence clicks immediately.',
      'Browse, Upload, Propose, Accept, and Undo cover nearly every everyday workflow without a single red warning wall.',
    ],
  },
  {
    id: 'desk-archive-swatches',
    title: 'Desk Archive: Paper & Ink Swatches',
    date: 'APR 2026',
    platform: 'Field Note',
    summary:
      'My running shortlist of warm cardstock creams, berry stamp inks, and legible monospace pairings.',
    body: [
      'Pairing an editorial serif with a slightly weathered typewriter mono gives small notes the rhythm of a pocket field journal.',
      'Sunlit beige gingham, matte charcoal cardstock, and a single pop of berry ink keep crowded desks feeling calm and cohesive.',
    ],
  },
];
