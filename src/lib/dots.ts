// The audit's 2014 result as 350 dots (one dot is about 600 students).
// Group sizes and flagged shares: arXiv 2502.01713, section 5.1.
const total = 350;
const groups = [
  { x: 130, size: 0.263, flagged: 0.03 },
  { x: 420, size: 0.574, flagged: 0.19 },
  { x: 725, size: 0.163, flagged: 0.5 },
];

export const labels = groups.map((g) => ({ x: g.x, text: `${Math.round(g.flagged * 100)}% flagged` }));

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
  const cells = shuffled(total);

  const dots: Dot[] = [];
  for (const group of groups) {
    const size = Math.round(group.size * total);
    const flagged = new Set(shuffled(size).slice(0, Math.round(size * group.flagged)));
    for (let k = 0; k < size; k++) {
      const cell = cells[dots.length];
      const radius = 10 * Math.sqrt(k + 0.5);
      const angle = k * 2.39996;
      dots.push({
        mixed: [18 + (cell % 25) * 36 + (random() - 0.5) * 14, 18 + Math.floor(cell / 25) * 28 + (random() - 0.5) * 10],
        grouped: [group.x + radius * Math.cos(angle), 165 + radius * Math.sin(angle)],
        flagged: flagged.has(k),
      });
    }
  }
  return dots;
}

export const dots = makeDots();
