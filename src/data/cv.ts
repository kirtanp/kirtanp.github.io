// The full record, one line per item, newest first.

export interface Item {
  when: string;
  what: string;
  where: string;
  href?: string;
}

export const cv: { title: string; items: Item[] }[] = [
  {
    title: 'Experience',
    items: [
      { when: '2021–2026', what: 'Doctoral researcher', where: 'TU Munich and Helmholtz AI, advised by Niki Kilbertus' },
      { when: '2021–2026', what: 'Board member and scientific advisor', where: 'AI Transparency Institute, part-time and voluntary', href: 'https://aitransparencyinstitute.com/' },
      { when: '2024–2025', what: 'CEO', where: 'AI Transparency Institute, voluntary' },
      { when: '2024–2025', what: 'Team leader, AI policy clinic', where: 'Center for AI and Digital Policy', href: 'https://www.caidp.org/global-academic-network/ai-policy-clinic/' },
      { when: '2024', what: 'Member, bias detection cohort', where: 'Algorithm Audit', href: 'https://algorithmaudit.eu/technical-tools/bdt/' },
      { when: '2020', what: 'Research intern', where: 'Swisscom Digital Lab, Lausanne. Fairness in classification and credit scoring' },
      { when: '2017–2020', what: 'Instructor and project manager', where: 'TechSpark Academy, Switzerland. Programming and machine learning for ages 9 to 17' },
      { when: '2016–2018', what: 'Research assistant', where: 'EPFL, combinatorial optimization, supervised by Ola Svensson' },
      { when: '2016', what: 'Strategy summer analyst', where: 'Goldman Sachs, Bengaluru' },
    ],
  },
  {
    title: 'Education',
    items: [
      { when: '2026', what: 'PhD in Computer Science', where: 'TU Munich, ELLIS PhD program', href: 'https://mediatum.ub.tum.de/?id=1785074' },
      { when: '2020', what: 'MSc in Computer Science', where: 'EPFL, specialization in data analytics' },
      { when: '2016', what: 'BS in Mathematics and Scientific Computing', where: 'IIT Kanpur, minor in theoretical computer science' },
      { when: 'Alongside school', what: 'Bachelor of Arts in Music, tabla', where: 'Bruhad Gujarat Sangeet Samiti' },
    ],
  },
  {
    title: 'Awards',
    items: [
      { when: '2026', what: 'Winner, HackApertus', where: 'Bern edition, with ArchAI, which answers questions about Swiss archives', href: 'https://hackapertus.ch/' },
      { when: '2026', what: 'AI Societal Impact Fellowship', where: 'AI Societal Impact Lab', href: 'https://www.aisocietalimpactlab.com/fellowship-autumn-2026' },
      { when: '2022', what: 'Outstanding Reviewer Award', where: 'ICML', href: 'https://icml.cc/Conferences/2022/Reviewers' },
      { when: '2016–2019', what: 'Research Scholars MSc Program', where: 'EPFL', href: 'https://www.epfl.ch/schools/ic/education/master/research-scholars/' },
      { when: '2013–2016', what: 'KVPY fellowship, all-India rank 7', where: 'National science fellowship, Government of India' },
    ],
  },
  {
    title: 'Talks',
    items: [
      { when: '2023', what: 'Partial identification in high dimensions', where: 'Invited talk, Statistics meets Causality, Paris' },
      { when: '2023', what: 'Stochastic causal programming', where: 'CLeaR, Tübingen', href: 'https://proceedings.mlr.press/v213/padh23a.html' },
      { when: '2022', what: 'EU governance of AI and protection of consumers', where: 'Panel, Université d’Artois, Douai' },
      { when: '2022', what: 'Correlations vs. causality', where: 'AI Governance Forum, Switzerland' },
      { when: '2021', what: 'Multi-objective fairness in classification', where: 'UAI, online', href: 'https://proceedings.mlr.press/v161/padh21a.html' },
    ],
  },
  {
    title: 'Teaching and service',
    items: [
      { when: '2024–2026', what: 'Expert panelist, responsible AI', where: 'MIT Sloan Management Review' },
      { when: '2022–2026', what: 'Reviewer', where: 'ICML, NeurIPS, UAI and CLeaR' },
      { when: '2019', what: 'Teaching assistant', where: 'EPFL, Advanced Information, Computation, Communication II' },
    ],
  },
];
