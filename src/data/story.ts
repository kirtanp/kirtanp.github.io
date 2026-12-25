// The trail on the homepage, in the order it is walked. Where each place sits on the map is in `src/lib/map.ts`.

export interface Chapter {
  id: 'gujarat' | 'kanpur' | 'lausanne' | 'munich' | 'fribourg';
  place: string;
  country: string;
  /** The line under the country on the map: university and degree, or current work. */
  sign: string;
  when: string;
  text: string[];
  links?: { label: string; href: string }[];
}

export const chapters: Chapter[] = [
  {
    id: 'gujarat',
    place: 'Gujarat',
    country: 'India',
    sign: 'Tabla and school',
    when: 'School years',
    text: ['I studied the tabla alongside school, and completed a Bachelor of Arts in Music.'],
  },
  {
    id: 'kanpur',
    place: 'Kanpur',
    country: 'India',
    sign: 'IIT Kanpur, B.S. in Mathematics',
    when: 'Until 2016',
    text: [
      'I studied mathematics and scientific computing at IIT Kanpur, with a minor in theoretical computer science.',
      'I also helped run the photography club.',
    ],
  },
  {
    id: 'lausanne',
    place: 'Lausanne',
    country: 'Switzerland',
    sign: 'EPFL, M.Sc. in Computer Science',
    when: '2016 to 2020',
    text: [
      'I did my master’s in computer science at EPFL, and taught programming to children and teenagers.',
      'My thesis at Swisscom was on fairness in machine learning. It included a look at bias in credit scoring, and led to a paper at UAI 2021.',
    ],
    links: [
      { label: 'Fairness paper', href: '/research/#fair-classification' },
      { label: 'MAMO, the code', href: '/projects/' },
    ],
  },
  {
    id: 'munich',
    place: 'Munich',
    country: 'Germany',
    sign: 'TU Munich, PhD in Reliable AI',
    when: '2021 to 2026',
    text: [
      'My PhD at the Technical University of Munich (TUM) was about decision making under uncertainty: what you can say about cause and effect when the data are incomplete.',
      'In the same years I co-developed a bias detection tool, and represented civil society in working groups for the EU Code of Practice on general-purpose AI.',
      'I also like fixing things, like my washing machine.',
    ],
    links: [
      { label: 'Causal inference', href: '/research/#causal-inference' },
      { label: 'Bias audit', href: '/research/#dutch-audit' },
      { label: 'Policy work', href: '/policy/' },
    ],
  },
  {
    id: 'fribourg',
    place: 'Fribourg',
    country: 'Switzerland',
    sign: 'AI evaluation and research',
    when: 'Now',
    text: ['I live in Fribourg and work on AI safety evaluations.', 'I like being close to the mountains.'],
  },
];
