export interface Core {
  name: string;
  info: string;
}

/** Nine cores, row by row; the fifth sits in the middle. */
export const cores: Core[] = [
  { name: 'C#', info: 'My main language on the back end.' },
  { name: '.NET', info: 'ASP.NET Core APIs, Entity Framework, microservices.' },
  { name: 'Angular', info: 'Morph is built with it.' },
  { name: 'EF Core', info: 'Data access in .NET.' },
  { name: 'ALEX', info: 'Software engineer. Click any core.' },
  { name: 'DevOps', info: 'DevOps on every previous project.' },
  { name: 'Docker', info: 'Self-hosted, reproducible deployments.' },
  { name: 'K8s', info: 'Kubernetes at work and in my homelab.' },
  { name: 'AI agents', info: 'Teams of AI coding agents, with review and merge gates.' },
];

/** The order in which the cores light up: the middle one first. */
export const powerOrder = [4, 1, 0, 2, 3, 5, 6, 7, 8];
