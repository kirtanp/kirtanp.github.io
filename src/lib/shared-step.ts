// Training one model for several goals at once, as in "Addressing fairness in classification
// with a model-agnostic multi-objective algorithm" (UAI 2021), section 5.
// The goals are made up: a "model" is a point on a map, and each goal's loss is the squared
// distance to its best spot. The training rule is the paper's: scale each gradient by the
// starting loss (equation 15), then step along their shortest combination (equation 14).

export type Point = [number, number];

export const width = 600;
export const height = 440;
export const start: Point = [540, 60];

export const goals: { name: string; short: string; best: Point }[] = [
  { name: 'Accuracy', short: 'Accuracy', best: [120, 350] },
  { name: 'Fairness by gender', short: 'Gender', best: [470, 310] },
  { name: 'Fairness by race', short: 'Race', best: [270, 90] },
];

const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1];

export const losses = (w: Point) => goals.map(({ best: [x, y] }) => ((w[0] - x) ** 2 + (w[1] - y) ** 2) / 2);

/** The shortest vector among all weighted averages of three vectors. */
function shortestCombination(g: Point[]): Point {
  const cross = (a: Point, b: Point) => a[0] * b[1] - a[1] * b[0];
  const turns = [cross(g[0], g[1]), cross(g[1], g[2]), cross(g[2], g[0])];
  if (turns.every((t) => t >= 0) || turns.every((t) => t <= 0)) return [0, 0];
  let shortest = g[0];
  for (const [a, b] of [[g[0], g[1]], [g[1], g[2]], [g[2], g[0]]]) {
    const along: Point = [b[0] - a[0], b[1] - a[1]];
    const t = Math.min(1, Math.max(0, -dot(a, along) / dot(along, along)));
    const p: Point = [a[0] + t * along[0], a[1] + t * along[1]];
    if (dot(p, p) < dot(shortest, shortest)) shortest = p;
  }
  return shortest;
}

/** The direction that improves every goal, or nothing if there is no such direction left. */
export function sharedDirection(w: Point, from: Point): Point | undefined {
  const scale = losses(from);
  // Starting exactly on a goal's best spot: any move makes that goal worse.
  if (scale.some((l) => l < 1e-9)) return undefined;
  const gradients = goals.map(({ best }, i): Point => [(w[0] - best[0]) / scale[i], (w[1] - best[1]) / scale[i]]);
  const [x, y] = shortestCombination(gradients);
  const length = Math.hypot(x, y);
  return length < 1e-7 ? undefined : [-x / length, -y / length];
}

/** Every position the model passes through, `step` map units at a time. */
export function train(from: Point, goal: 'accuracy' | 'all', step = 2): Point[] {
  const path: Point[] = [from];
  let w = from;
  for (let i = 0; i < 1000; i++) {
    let next: Point;
    if (goal === 'accuracy') {
      const [x, y] = goals[0].best;
      const left = Math.hypot(x - w[0], y - w[1]);
      if (left < 1e-9) break;
      const t = Math.min(1, step / left);
      next = [w[0] + t * (x - w[0]), w[1] + t * (y - w[1])];
    } else {
      const direction = sharedDirection(w, from);
      if (!direction) break;
      next = [w[0] + step * direction[0], w[1] + step * direction[1]];
      // Stop rather than take a step that would make any goal worse.
      const before = losses(w);
      if (losses(next).some((l, k) => l >= before[k])) {
        if (step < 0.05) break;
        step /= 2;
        continue;
      }
    }
    path.push(next);
    w = next;
  }
  return path;
}
