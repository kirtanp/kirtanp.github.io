// Public code Kirtan helped build that other people can use. Newest first.

export interface Project {
  name: string;
  when: string;
  what: string;
  part: string;
  result: string;
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: 'ArchAI',
    when: '2026',
    what: 'Answers questions about Swiss archives in German, French and English, and cites its sources. It is built on Apertus, the open Swiss language model, and covers 4.5 million archive records.',
    part: 'I designed the infrastructure with a teammate and worked on evaluation, in a team of five. I now lead its further development.',
    result: 'Better search raised the share of questions where the correct source comes first from 64% to 92%, on 380 test questions. Winner of HackApertus 2026 in Bern.',
    links: [{ label: 'Code', href: 'https://github.com/swiss-archAI/archai' }],
  },
  {
    name: 'Unsupervised bias detection',
    when: '2024, with Algorithm Audit',
    what: 'Finds groups that an algorithm treats differently, without needing demographic data or a guess about who is affected. It comes as a Python package and a web app that needs no code.',
    part: 'Co-developer, and co-author of the paper.',
    result: 'Used to audit an algorithm that selected Dutch students for fraud checks, applied to more than 350,000 students. In the 2014 data it found a group in which half were flagged, against 3% and 19% in the other two.',
    links: [
      { label: 'Web app', href: 'https://algorithmaudit.eu/technical-tools/bdt/#web-app' },
      { label: 'Code', href: 'https://github.com/NGO-Algorithm-Audit/unsupervised-bias-detection' },
      { label: 'Paper', href: '/research/#dutch-audit' },
    ],
  },
  {
    name: 'MAMO',
    when: '2020, with Swisscom',
    what: 'A PyTorch framework for training models with several goals at once, such as accuracy, revenue and fairness. It is aimed at recommender systems.',
    part: 'Co-built and open-sourced it during my master’s thesis at Swisscom.',
    result: 'Used for the fair classifier in our UAI 2021 paper.',
    links: [
      { label: 'Code', href: 'https://github.com/swisscom/ai-research-mamo-framework' },
      { label: 'Paper', href: '/research/#fair-classification' },
    ],
  },
];
