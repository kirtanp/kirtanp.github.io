// A straight-line example of bounding an effect when a hidden factor is possible.
// Simplified from "Stochastic causal programming for bounding treatment effects" (Padh et al., CLeaR 2023),
// which finds the smallest and largest effect among all causal models that match the data (section 2.2).
//
// Model: outcome = effect * dose + hidden, where the dose has variance 1 and `hidden` may be correlated with it.
// The data fix only the trend and the variance left around it. For each correlation r there is exactly one
// effect that gives the same data: trend - r * sqrt(leftover / (1 - r^2)).
export const trend = 0.5;
const leftover = 0.5;

/** The assumed limit on the correlation between the dose and the hidden factor. */
export const limit = 0.5;

export const effect = (r: number) => trend - r * Math.sqrt(leftover / (1 - r * r));

export const signed = (n: number) => (n < 0 ? '−' : '+') + Math.abs(n).toFixed(2);

export const range = { low: effect(limit), high: effect(-limit) };

// The picture is 600 by 400, with the average dose and outcome in the middle.
const width = 600;
const height = 400;
const perDose = 100;
const perOutcome = 72;
export const at = (dose: number, outcome: number): [number, number] => [width / 2 + dose * perDose, height / 2 - outcome * perOutcome];

const edge = 2.9;
/** The start and end of a line through the middle. */
export function line(slope: number) {
  const [x1, y1] = at(-edge, -edge * slope);
  const [x2, y2] = at(edge, edge * slope);
  return { x1, y1, x2, y2 };
}

function makeDots() {
  // Seeded, so the picture is the same in every build. This seed keeps every dot inside the frame.
  let seed = 47514;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const normal = () => Math.sqrt(-2 * Math.log(random())) * Math.cos(2 * Math.PI * random());
  const mean = (list: number[]) => list.reduce((sum, x) => sum + x, 0) / list.length;
  const product = (a: number[], b: number[]) => mean(a.map((x, i) => x * b[i]));
  const centred = (list: number[]) => list.map((x) => x - mean(list));
  const scaled = (list: number[], variance: number) => list.map((x) => x * Math.sqrt(variance / product(list, list)));

  // Adjusted so that the dots have exactly the trend and variances above, not just roughly.
  const count = 80;
  const dose = scaled(centred(Array.from({ length: count }, normal)), 1);
  const noise = centred(Array.from({ length: count }, normal));
  const overlap = product(noise, dose);
  const rest = scaled(noise.map((x, i) => x - overlap * dose[i]), leftover);
  return dose.map((x, i) => ({ dose: x, outcome: trend * x + rest[i] }));
}

export const dots = makeDots();

export function reading(r: number) {
  const value = signed(effect(r));
  if (r === 0) return `If no hidden factor is involved, the trend is the effect: ${value} per unit of dose.`;
  if (r < 0) return `If a hidden factor hides part of the effect, the treatment does more than the trend suggests: ${value} per unit of dose.`;
  return `If a hidden factor exaggerates the effect, the treatment does less than the trend suggests: ${value} per unit of dose.`;
}
