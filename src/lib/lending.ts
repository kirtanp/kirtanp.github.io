// A lender that only learns from the loans it grants, for "Fairness under uncertainty in
// sequential decisions" (FAccT 2026), section 3: lend if estimate + uncertainty > threshold.
// The numbers are made up. Four in five applicants repay in both groups, but the lender
// starts with a low estimate for group B, based on only five loans.

export const line = 0.7;
export const quarters = 10;
export const perQuarter = 5;
const repaying = 4;
// A repaid loan earns 1 and an unpaid one loses this much, so lending breaks even at the line.
const loss = line / (1 - line);

export interface Quarter {
  estimate: number;
  /** Half the width of the 95% interval. */
  margin: number;
  loans: number;
  profit: number;
}

export const groups = [
  { name: 'Group A', pastLoans: 50, repaid: 40 },
  { name: 'Group B', pastLoans: 5, repaid: 3 },
];

/** The state at the start and after each quarter. Loans and profit are running totals. */
export function run(group: (typeof groups)[number], withUncertainty: boolean): Quarter[] {
  let n = group.pastLoans;
  let repaid = group.repaid;
  let loans = 0;
  let profit = 0;
  const state = (): Quarter => {
    const estimate = repaid / n;
    return { estimate, margin: 1.96 * Math.sqrt((estimate * (1 - estimate)) / n), loans, profit };
  };
  const states = [state()];
  for (let q = 0; q < quarters; q++) {
    const { estimate, margin } = states[q];
    if ((withUncertainty ? estimate + margin : estimate) > line) {
      n += perQuarter;
      repaid += repaying;
      loans += perQuarter;
      profit += repaying - (perQuarter - repaying) * loss;
    }
    states.push(state());
  }
  return states;
}

export const runs = {
  off: groups.map((g) => run(g, false)),
  on: groups.map((g) => run(g, true)),
};
