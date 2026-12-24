// One data set, several causal diagrams, for "Your assumed DAG is wrong and here's how to
// deal with it" (CLeaR 2025), sections 2.1 and 4.3.
// The correlations are made up. In each diagram the effect of coffee on focus is the
// coefficient of coffee in a linear regression that adjusts for whatever points into coffee.
// The valid diagrams link every pair of variables, so all of them fit the data equally well.

type Variable = 'coffee' | 'sleep' | 'stress' | 'focus';

const correlations: Record<string, number> = {
  'coffee sleep': -0.5,
  'coffee stress': 0.5,
  'sleep stress': -0.4,
  'focus sleep': 0.6,
  'focus stress': -0.5,
  'coffee focus': -0.2,
};
const correlation = (a: Variable, b: Variable) => (a === b ? 1 : correlations[[a, b].sort().join(' ')]);

/** Solves the linear system m x = b. */
function solve(m: number[][], b: number[]): number[] {
  const rows = m.map((row, i) => [...row, b[i]]);
  rows.forEach((pivot, i) => {
    const lead = pivot[i];
    for (let k = 0; k < pivot.length; k++) pivot[k] /= lead;
    rows.forEach((row, j) => {
      const factor = row[i];
      if (j !== i) for (let k = 0; k < row.length; k++) row[k] -= factor * pivot[k];
    });
  });
  return rows.map((row) => row[b.length]);
}

/** Which way the two uncertain arrows point. */
export interface Diagram {
  sleepToCoffee: boolean;
  stressToCoffee: boolean;
}

/** The effect of coffee on focus, or nothing if the arrows form a loop. Stress always affects sleep. */
export function effect({ sleepToCoffee, stressToCoffee }: Diagram): number | undefined {
  if (sleepToCoffee && !stressToCoffee) return undefined;
  const variables: Variable[] = ['coffee'];
  if (sleepToCoffee) variables.push('sleep');
  if (stressToCoffee) variables.push('stress');
  return solve(
    variables.map((a) => variables.map((b) => correlation(a, b))),
    variables.map((a) => correlation(a, 'focus')),
  )[0];
}

export const signed = (x: number) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2);
