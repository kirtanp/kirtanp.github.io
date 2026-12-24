// Named roles in institutions and expert groups. The longest, broadest role comes first.

export interface Role {
  institution: string;
  role: string;
  text?: string;
  parts?: { title: string; text: string }[];
  links?: { label: string; href: string }[];
}

export const roles: Role[] = [
  {
    institution: 'AI Transparency Institute',
    role: 'Board member and scientific advisor, 2021 to 2026, part-time and voluntary. CEO, 2024 to 2025.',
    parts: [
      {
        title: 'EU Code of Practice for general-purpose AI',
        text: 'Represented civil society in the working groups on technical risk mitigation and on internal risk management. We argued for more transparency, incident reporting, stronger external evaluation, and reporting of water and energy use.',
      },
      {
        title: 'Council of Europe Committee on AI',
        text: 'Represented civil society for the institute while the committee developed HUDERIA, a method for assessing the risks AI poses to human rights, democracy and the rule of law.',
      },
      {
        title: 'AI Governance Forum',
        text: 'Co-organizer of this Swiss forum on regulating emerging technologies.',
      },
    ],
    links: [
      { label: 'Institute', href: 'https://aitransparencyinstitute.com/' },
      { label: 'Forum', href: 'https://ai-gf.com/' },
    ],
  },
  {
    institution: 'Center for AI and Digital Policy',
    role: 'Team leader, AI policy clinic, 2024 to 2025',
    text: 'Led more than 20 international researchers from law, technology and policy in updating an index of national AI policies.',
    links: [{ label: 'Policy clinic', href: 'https://www.caidp.org/global-academic-network/ai-policy-clinic/' }],
  },
  {
    institution: 'MIT Sloan Management Review',
    role: 'Expert panelist, 2024 to 2026',
    text: 'One of an international group of experts on how organizations put responsible AI into practice.',
  },
  {
    institution: 'AI Societal Impact Lab',
    role: 'Fellow, autumn 2026',
    links: [{ label: 'Fellowship', href: 'https://www.aisocietalimpactlab.com/fellowship-autumn-2026' }],
  },
];
