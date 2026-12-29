export interface Job {
  period: string;
  role: string;
  company: string;
  summary: string;
  points: { project?: string; text: string }[];
}

export const jobs: Job[] = [
  {
    period: 'Dec 2025 — now',
    role: 'Software Engineer',
    company: 'Labman Automation Ltd',
    summary: 'Developing laboratory automation software for the pharmaceutical industry.',
    points: [
      { text: 'Own the development of one system and contribute to others' },
      { text: 'Provide technical guidance and help shape the team’s technical direction' },
      { text: 'Develop shared libraries and improve CI/CD' },
      { text: 'Deliver integrations with customer systems' },
    ],
  },
  {
    period: 'Oct 2020 — Dec 2025',
    role: 'Junior → Senior Software Engineer',
    company: 'Qualified Consulting',
    summary:
      'Progressed from Junior .NET Developer to Senior Software Engineer, with DevOps responsibility on all projects.',
    points: [
      {
        project: 'ATLAS Live Tracking',
        text: 'developed Bluetooth race timing for events of around 250 athletes; profiled and optimised most microservices and applications',
      },
      {
        project: 'Intranet',
        text: 'delivered numerous subsystems, a library translating jQuery DataTables requests into LINQ queries, and hybrid database and Elasticsearch search for greater reliability; migrated file storage to MinIO',
      },
      {
        project: 'Warehouse App',
        text: 'built product synchronisation from scratch, covering 50,000+ products across four countries in around five hours; reduced order picking and packing time',
      },
      {
        project: 'emarki.eu (e-commerce)',
        text: 're-engineered parts of WordPress to support 100,000 products and their variations; integrated Stripe and LiqPay',
      },
      {
        project: 'DeluxPost and Kolej na Paczke (parcel delivery)',
        text: 'worked on the pricing decision engine',
      },
      {
        project: 'Finance App',
        text: 'built tracking of payments, salaries and employee activity for a client',
      },
    ],
  },
];

export const education: Job[] = [
  {
    period: '2018 — 2022',
    role: 'BSc, Computer Engineering',
    company: 'Lviv Polytechnic National University',
    summary: 'Specialised computer systems. Further master’s-level coursework, 2024.',
    points: [],
  },
];
