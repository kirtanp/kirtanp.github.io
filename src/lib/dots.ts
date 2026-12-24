// The audit's 2014 result as 350 dots (one dot is about 600 students).
// Group sizes and flagged shares: arXiv 2502.01713, section 5.1.
// `background` is the estimated share with a non-European migration background: section 5.2.
// The paper only had totals per group, so single dots can't be marked by background.
const total = 350;
const groups = [
  { x: 130, size: 0.263, flagged: 0.03, background: 0.1 },
  { x: 420, size: 0.574, flagged: 0.19, background: 0.17 },
  { x: 725, size: 0.163, flagged: 0.5, background: 0.41 },
];

const percent = (share: number) => `${Math.round(share * 100)}%`;

export const labels = groups.map((g) => ({ x: g.x, text: `${percent(g.flagged)} flagged`, background: percent(g.background) }));

export interface Dot {
  mixed: [number, number];
  grouped: [number, number];
  flagged: boolean;
}

function makeDots(): Dot[] {
  // Seeded, so the picture is the same in every build.
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const shuffled = (length: number) => {
    const list = Array.from({ length }, (_, i) => i);
    for (let i = length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  };

  // Mixed positions: random, but far enough apart that dots never overlap.
  const mixed: [number, number][] = [];
  while (mixed.length < total) {
    const x = 12 + random() * 876;
    const y = 12 + random() * 376;
    if (mixed.every(([a, b]) => Math.hypot(a - x, b - y) > 20)) mixed.push([x, y]);
  }

  const dots: Dot[] = [];
  for (const group of groups) {
    const size = Math.round(group.size * total);
    const flagged = new Set(shuffled(size).slice(0, Math.round(size * group.flagged)));
    for (let k = 0; k < size; k++) {
      const radius = 10 * Math.sqrt(k + 0.5);
      const angle = k * 2.39996;
      dots.push({
        mixed: mixed[dots.length],
        grouped: [group.x + radius * Math.cos(angle), 165 + radius * Math.sin(angle)],
        flagged: flagged.has(k),
      });
    }
  }
  return dots;
}

export const dots = makeDots();
