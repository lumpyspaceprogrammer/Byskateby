export type BookMode = 'turn' | 'stick' | 'orbit';

export type ScrapCategory = 'all' | 'tapes' | 'tickets' | 'stamps' | 'stickers' | 'labels';

export interface ScrapItemDef {
  id: string;
  label: string;
  category: Exclude<ScrapCategory, 'all'>;
  defaultW: number;
  defaultH: number;
  defaultRot: number;
}

export interface PlacedScrap {
  uid: string;
  scrapId: string;
  spread: number; // 1..9
  xPct: number; // relative to open spread container (can overflow < 0 or > 100!)
  yPct: number;
  rotation: number;
  scale: number;
  zIndex: number;
}

export const SCRAP_CATEGORIES: { id: ScrapCategory; label: string }[] = [
  { id: 'all', label: 'all' },
  { id: 'tapes', label: 'tapes' },
  { id: 'tickets', label: 'tickets' },
  { id: 'stamps', label: 'stamps' },
  { id: 'stickers', label: 'stickers' },
  { id: 'labels', label: 'labels' },
];

export const SCRAP_CATALOG: ScrapItemDef[] = [
  // Tapes (gingham, checker, grid, striped washi strips)
  { id: 'tape-lime-gingham', label: 'Apple gingham tape', category: 'tapes', defaultW: 150, defaultH: 26, defaultRot: -2 },
  { id: 'tape-pink-gingham', label: 'Carnation gingham', category: 'tapes', defaultW: 138, defaultH: 24, defaultRot: 3 },
  { id: 'tape-indigo-checker', label: 'Indigo checker tape', category: 'tapes', defaultW: 132, defaultH: 22, defaultRot: -4 },
  { id: 'tape-lace-pink', label: 'Scallop lace strip', category: 'tapes', defaultW: 146, defaultH: 22, defaultRot: 1 },

  // Tickets & Receipts
  { id: 'ticket-fare-pink', label: 'Pink fare ticket', category: 'tickets', defaultW: 84, defaultH: 134, defaultRot: -8 },
  { id: 'ticket-airmail-blue', label: 'Air mail slip', category: 'tickets', defaultW: 132, defaultH: 62, defaultRot: 4 },
  { id: 'ticket-parcel-green', label: 'Parcel stub', category: 'tickets', defaultW: 62, defaultH: 132, defaultRot: 6 },
  { id: 'ticket-receipt-mini', label: 'Mini receipt', category: 'tickets', defaultW: 96, defaultH: 126, defaultRot: -4 },

  // Rubber Ink Stamps
  { id: 'stamp-handmade-red', label: 'Handmade seal', category: 'stamps', defaultW: 86, defaultH: 86, defaultRot: -6 },
  { id: 'stamp-airmail-indigo', label: 'Via air mail stamp', category: 'stamps', defaultW: 108, defaultH: 52, defaultRot: 5 },
  { id: 'stamp-approved-pink', label: '2026 Verified stamp', category: 'stamps', defaultW: 92, defaultH: 68, defaultRot: -10 },

  // Stickers
  { id: 'sticker-smiley-heart', label: 'Smiley heart patch', category: 'stickers', defaultW: 84, defaultH: 78, defaultRot: 7 },
  { id: 'sticker-sour-star', label: 'Acid starburst', category: 'stickers', defaultW: 68, defaultH: 68, defaultRot: -12 },
  { id: 'sticker-lace-heart', label: 'Lace heart doily', category: 'stickers', defaultW: 96, defaultH: 88, defaultRot: 4 },
  { id: 'sticker-plumbob-bow', label: 'Bow charm decal', category: 'stickers', defaultW: 72, defaultH: 72, defaultRot: -6 },

  // Labels & Tags
  { id: 'label-barcode-tag', label: 'String hang tag', category: 'labels', defaultW: 84, defaultH: 118, defaultRot: 6 },
  { id: 'label-archive-lime', label: 'Index slip', category: 'labels', defaultW: 96, defaultH: 132, defaultRot: -3 },
  { id: 'label-cobalt-54782', label: 'Blue parcel sticker', category: 'labels', defaultW: 96, defaultH: 58, defaultRot: -5 },
];

export function getScrapDef(id: string): ScrapItemDef | undefined {
  return SCRAP_CATALOG.find((s) => s.id === id);
}
