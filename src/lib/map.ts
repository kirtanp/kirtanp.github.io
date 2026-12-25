// Where everything stands on the homepage map, once for wide screens and once for tall ones.
// The drawings themselves are in `src/assets/`, made by the two scripts in `scripts/`.
import type { Chapter } from '../data/story';
import wideLines from '../assets/mountains-wide.json';
import tallLines from '../assets/mountains-tall.json';

type Point = [number, number];

export interface Layout {
  width: number;
  height: number;
  /** Where the frame starts, above 0 to leave room for the tabs on small phones. */
  top: number;
  mountains: typeof wideLines;
  /** Size of the landmarks. */
  scale: number;
  /** `art` moves the landmark sideways, so the portrait doesn't cover it. */
  stops: { id: Chapter['id']; at: Point; art?: number; label: Point; anchor: 'start' | 'middle' | 'end' }[];
  /** Extra points the trail passes on its way to a stop. */
  via: Record<number, Point[]>;
  /** The labels stand above the real summits: Eiger, Mönch and Jungfrau. */
  peaks: { name: 'Research' | 'Projects' | 'Policy'; summit: Point; label: number }[];
}

const summit = (p: number[]) => [p[0], p[1]] as Point;

export const wide: Layout = {
  width: 1440,
  height: 900,
  top: 0,
  mountains: wideLines,
  scale: 1,
  stops: [
    { id: 'gujarat', at: [292, 718], art: -124, label: [168, 752], anchor: 'middle' },
    { id: 'kanpur', at: [436, 704], label: [436, 742], anchor: 'middle' },
    { id: 'lausanne', at: [706, 718], label: [706, 756], anchor: 'middle' },
    { id: 'munich', at: [972, 704], label: [972, 742], anchor: 'middle' },
    { id: 'fribourg', at: [1244, 714], label: [1244, 752], anchor: 'middle' },
  ],
  via: { 1: [[350, 718]], 2: [[570, 700]], 3: [[840, 722]], 4: [[1110, 698]] },
  peaks: [
    { name: 'Research', summit: summit(wideLines.peaks.eiger), label: 278 },
    { name: 'Projects', summit: summit(wideLines.peaks.monch), label: 250 },
    { name: 'Policy', summit: summit(wideLines.peaks.jungfrau), label: 242 },
  ],
};

export const tall: Layout = {
  width: 390,
  height: 816,
  top: -16,
  mountains: tallLines,
  scale: 0.46,
  stops: [
    { id: 'gujarat', at: [116, 722], art: -50, label: [122, 678], anchor: 'start' },
    { id: 'kanpur', at: [332, 658], label: [302, 615], anchor: 'end' },
    { id: 'lausanne', at: [66, 596], label: [116, 553], anchor: 'start' },
    { id: 'munich', at: [326, 534], label: [288, 491], anchor: 'end' },
    { id: 'fribourg', at: [66, 470], label: [114, 430], anchor: 'start' },
  ],
  via: { 1: [[230, 723], [366, 690]], 2: [[180, 659], [26, 628]], 3: [[270, 599], [370, 568]], 4: [[180, 535], [28, 503]] },
  peaks: [
    { name: 'Research', summit: summit(tallLines.peaks.eiger), label: 226 },
    { name: 'Projects', summit: summit(tallLines.peaks.monch), label: 190 },
    { name: 'Policy', summit: summit(tallLines.peaks.jungfrau), label: 196 },
  ],
};

/** A smooth line through all stops. */
export function drawTrail({ stops, via }: Layout) {
  const points = stops.flatMap((s, i) => [...(via[i] ?? []), s.at]);
  const f = (n: number) => n.toFixed(1);
  let d = `M${points[0]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, e] = [points[i - 1] ?? points[i], points[i], points[i + 1], points[i + 2] ?? points[i + 1]];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)},${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)},${f(c[1] - (e[1] - b[1]) / 6)} ${c}`;
  }
  return d;
}
