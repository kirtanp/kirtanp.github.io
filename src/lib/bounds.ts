// Range of possible average effects when only part of the outcomes is observed.
// Made-up study: 40% of people get the treatment. The average outcome is 0.62 among
// the treated and 0.45 among the rest. `d` (0 to 1) is how far the outcomes nobody
// observed may lie from the ones that were observed.
const treated = 0.4;
const meanTreated = 0.62;
const meanUntreated = 0.45;

const clip = (x: number) => Math.min(1, Math.max(0, x));
const signed = (n: number) => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);

/** Position on the axis in percent, with "no effect" in the middle. */
const position = (effect: number) => 50 + (effect * 100) / 1.8;

export function bounds(d: number) {
  const ifTreated = (m: number) => treated * meanTreated + (1 - treated) * clip(m);
  const ifUntreated = (m: number) => (1 - treated) * meanUntreated + treated * clip(m);
  const low = ifTreated(meanTreated - d) - ifUntreated(meanUntreated + d);
  const high = ifTreated(meanTreated + d) - ifUntreated(meanUntreated - d);
  const lowPoints = Math.round(low * 100);
  const highPoints = Math.round(high * 100);
  const exact = lowPoints === highPoints;

  let reading = `The effect is between ${signed(lowPoints)} and ${signed(highPoints)} points. `;
  if (exact) {
    reading = `The effect is exactly ${signed(lowPoints)} points, but only if the people you missed are just like the people you saw.`;
  } else if (lowPoints > 0) {
    reading += 'You can say the treatment helps, but not exactly how much.';
  } else {
    reading += 'The data alone can’t tell you whether the treatment helps.';
  }

  return {
    left: position(low),
    right: position(high),
    lowLabel: signed(lowPoints),
    highLabel: exact ? '' : signed(highPoints),
    reading,
  };
}
