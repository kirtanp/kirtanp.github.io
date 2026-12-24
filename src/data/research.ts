// Papers by theme, newest first. To add one, copy an entry and edit it.
// In `authors`, keep the published order and mark equal contribution with *.

export interface Paper {
  /** Only for papers that another page links to, or that have an `idea`. */
  id?: string;
  year: number;
  title: string;
  /** One sentence for readers outside the field. */
  summary: string;
  authors: string;
  venue: string;
  href: string;
  code?: string;
  /**
   * The interactive explanation shown under the paper, and the question next to its picture at the top of the page.
   * The components are listed in `src/pages/research.astro`, and the small pictures are in `src/components/IdeaRow.astro`.
   */
  idea?: { piece: 'shared-step' | 'hidden-factor' | 'diagram-flip' | 'lending-loop' | 'audit-dots'; question: string };
}

export interface Theme {
  id: 'causal-inference' | 'fairness' | 'governance';
  title: string;
  summary: string;
  papers: Paper[];
}

export const themes: Theme[] = [
  {
    id: 'causal-inference',
    title: 'Causal inference',
    summary:
      'Causal claims usually rest on strong assumptions. I develop methods that give a range for an effect instead of a falsely exact number, and that show how the conclusion changes as assumptions are relaxed.',
    papers: [
      {
        year: 2026,
        title: 'Navigating the assumption-inference tradeoff in causal effect estimation',
        summary: 'How conclusions about cause and effect change as assumptions are relaxed, and what can still be said when an exact answer is out of reach.',
        authors: 'K. Padh',
        venue: 'Doctoral dissertation, TU Munich',
        href: 'https://mediatum.ub.tum.de/?id=1785074',
      },
      {
        year: 2026,
        title: 'Cluster-DAGs as powerful background knowledge for causal discovery',
        summary: 'Uses what is already known about groups of variables to find cause-and-effect links more accurately. Tested on simulated data.',
        authors: 'J.M. Ruiz de Vargas, K. Padh, N. Kilbertus',
        venue: 'Transactions on Machine Learning Research',
        href: 'https://arxiv.org/abs/2512.10032',
      },
      {
        id: 'assumed-dag',
        year: 2025,
        title: 'Your assumed DAG is wrong and here’s how to deal with it',
        summary: 'Computes a range for an effect across many plausible causal diagrams (DAGs), instead of betting on a single one.',
        authors: 'K. Padh*, Z. Li*, C. Casolo, N. Kilbertus',
        venue: 'Causal Learning and Reasoning (CLeaR) 2025',
        href: 'https://proceedings.mlr.press/v275/padh25a.html',
        code: 'https://github.com/zhufengli/your_dag_is_wrong',
        idea: { piece: 'diagram-flip', question: 'Does coffee help you focus?' },
      },
      {
        id: 'bounding-effects',
        year: 2023,
        title: 'Stochastic causal programming for bounding treatment effects',
        summary: 'Works out how large or small an effect could be when hidden factors make an exact answer impossible.',
        authors: 'K. Padh, J. Zeitler, D. Watson, M. Kusner, R. Silva, N. Kilbertus',
        venue: 'CLeaR 2023, oral presentation',
        href: 'https://proceedings.mlr.press/v213/padh23a.html',
        idea: { piece: 'hidden-factor', question: 'What could a hidden factor change?' },
      },
    ],
  },
  {
    id: 'fairness',
    title: 'Fairness and auditing',
    summary:
      'Decisions about grants or loans can treat groups differently without anyone noticing. I study how to detect this without demographic data, and how unfair effects build up over time.',
    papers: [
      {
        id: 'sequential-decisions',
        year: 2026,
        title: 'Fairness under uncertainty in sequential decisions',
        summary: 'A bank can’t know whether a loan it refused would have been repaid. We study how such gaps add up for under-represented groups, and how to reduce the harm.',
        authors: 'M.S.A. Lee*, K. Padh*, D. Watson*, N. Kilbertus, J. Singh',
        venue: 'ACM Conference on Fairness, Accountability, and Transparency (FAccT) 2026',
        href: 'https://arxiv.org/abs/2604.21711',
        idea: { piece: 'lending-loop', question: 'What if a lender counts its uncertainty?' },
      },
      {
        id: 'dutch-audit',
        year: 2026,
        title: 'Auditing a Dutch public sector risk profiling algorithm using an unsupervised bias detection tool',
        summary: 'Shows that unequal treatment can be found without data on migration background, in an algorithm used to select students for fraud checks.',
        authors: 'F. Holstege, M. Jorgensen, K. Padh, J. Parie, K. Proroković, J. Persson, L. Snoek',
        venue: 'International Association for Safe and Ethical AI conference (IASEAI) 2026',
        href: 'https://arxiv.org/abs/2502.01713',
        code: 'https://github.com/NGO-Algorithm-Audit/unsupervised-bias-detection',
        idea: { piece: 'audit-dots', question: 'Who gets flagged for fraud checks?' },
      },
      {
        id: 'fair-classification',
        year: 2021,
        title: 'Addressing fairness in classification with a model-agnostic multi-objective algorithm',
        summary: 'Trains one model for accuracy and several kinds of fairness at once, and approximates fairness measures more closely than earlier methods.',
        authors: 'K. Padh, D. Antognini, E. Lejal-Glaude, B. Faltings, C. Musat',
        venue: 'Uncertainty in Artificial Intelligence (UAI) 2021, oral presentation',
        href: 'https://proceedings.mlr.press/v161/padh21a.html',
        code: 'https://github.com/swisscom/ai-research-mamo-framework',
        idea: { piece: 'shared-step', question: 'Can one model work towards three goals?' },
      },
    ],
  },
  {
    id: 'governance',
    title: 'AI governance',
    summary:
      'What would it take to check an AI system independently, and what should be measured? This work connects the technical side to regulation.',
    papers: [
      {
        year: 2026,
        title: 'Can AI be auditable?',
        summary: 'What it takes to check an AI system independently, and why it is still hard: opaque systems, uneven documentation and no standard tools.',
        authors: 'H. Verma, K. Padh, E. Thelisson',
        venue: 'Chapter in Operationalizing Responsible AI, Cambridge University Press',
        href: 'https://doi.org/10.1017/9781009625180.008',
      },
      {
        year: 2023,
        title: 'Toward responsible AI use: Considerations for sustainability impact assessment',
        summary: 'Proposes an index for tracking the environmental and social impact of a company’s AI, including its water and electricity use.',
        authors: 'E. Thelisson, G. Mika, Q. Schneiter, K. Padh, H. Verma',
        venue: 'Preprint',
        href: 'https://arxiv.org/abs/2312.11996',
      },
      {
        year: 2017,
        title: 'Regulatory mechanisms and algorithms towards trust in AI/ML',
        summary: 'An early paper on how regulation and algorithms could each contribute to trust in AI.',
        authors: 'E. Thelisson, K. Padh, L.E. Celis',
        venue: 'IJCAI 2017 Workshop on Explainable AI',
        href: 'https://www.researchgate.net/publication/318913104_Regulatory_Mechanisms_and_Algorithms_towards_Trust_in_AIML',
      },
    ],
  },
];
