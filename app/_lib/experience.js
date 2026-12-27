// x and y are positions on the map in Expedition.jsx, plotted from latitude and longitude.
export const places = [
  {
    id: 'leipzig', name: 'Leipzig, Germany', pin: [138, 126], label: [126, 176, 'start'],
    entries: [{
      role: 'Software Developer', at: 'nextbike GmbH', when: 'March 2025 to November 2026',
      points: [
        'Implemented around 500 rates and tariffs for brands and partners in several European countries.',
        'Automated changes to tens of thousands of customer records with scripts and SQL, and analysed the data in Grafana.',
        'Developed PHP software and shipped features to users through a beta environment.',
        'Contributed to a team project integrating MISP threat intelligence into the architecture.',
        'Managed the scheduled cron jobs.',
      ],
      skills: ['PHP', 'SQL', 'Grafana', 'MISP', 'Cron jobs'],
    }],
  },
  {
    id: 'cottbus', name: 'Cottbus, Germany', pin: [164, 112], label: [176, 86, 'start'],
    entries: [{
      role: 'MSc Artificial Intelligence', at: 'BTU Cottbus-Senftenberg', when: '2024/25 to present',
      points: [
        'Alongside the degree: RAG, LLM applications and open models, written up in public articles.',
        'Published an 820,000-row dataset on Hugging Face.',
      ],
      skills: [],
    }],
  },
  {
    id: 'surat', name: 'Surat, India', pin: [864, 444], label: [890, 424, 'start'],
    entries: [{
      role: 'Software Developer', at: 'CIFS-CODE', when: 'March 2023 to May 2024',
      points: [
        'Full-stack development with a focus on secure authentication flows.',
        'Owned API integration end to end, connecting front-end components with back-end services.',
      ],
      skills: ['API integration', 'Authentication flows'],
    }],
  },
  {
    id: 'novo', name: 'Novocherkassk, Russia', pin: [471, 164], label: [471, 136, 'middle'],
    entries: [
      {
        role: 'Software Developer', at: 'Trigger-Solution', when: 'August 2020 to March 2022',
        points: [
          'Lead developer across the full product lifecycle, mainly for US-based B2B clients.',
          'Built and maintained a shared component package that cut repeated work across projects.',
          'Managed client relationships and requirements.',
        ],
        skills: ['JavaScript'],
      },
      { role: 'BSc Computer Science and Engineering', at: 'Platov South-Russian State Polytechnic University', when: '2019 to 2023', points: [], skills: [] },
      { role: 'Freelance English tutor', at: null, when: 'December 2020 to February 2022, students aged 10 to 30', points: [], skills: [] },
    ],
  },
];
export const jobs = places.flatMap(p => p.entries.filter(e => e.skills.length));
