export interface Skill {
  name: string;
  detail?: string;
}

export const agentic: Skill = {
  name: 'Agentic development',
  detail:
    'Teams of AI coding agents (Claude Code), with specialised roles, reusable skills, review and merge gates',
};

export const coreSkills: Skill[] = [
  { name: '.NET', detail: 'C#, ASP.NET Core, MVC, EF Core, Identity' },
  {
    name: 'Architecture',
    detail: 'Microservices, CQRS, Vertical Slice, Clean Architecture, Domain-Driven Design',
  },
  { name: 'Angular' },
  {
    name: 'DevOps',
    detail:
      'Docker, Kubernetes, CI/CD (GitHub Actions, Azure DevOps), Terraform, Ansible, Helm, GitOps, Rancher, kops, kubeadm, Linux, nginx, Git, Proxmox, Cloudflare',
  },
];

export const otherSkills: Skill[] = [
  {
    name: 'Cloud',
    detail:
      'AWS (EC2, S3, RDS, SQS); Azure (App Service, Functions, WebJobs, Service Bus, AI Search, Blob Storage)',
  },
  {
    name: '.NET libraries',
    detail: 'Dapper, MediatR, AutoMapper, OpenAPI, Native AOT, xUnit, Hangfire, Serilog',
  },
  {
    name: 'Integration',
    detail:
      'REST, SOAP, gRPC, SignalR, WebSockets, MQTT, TCP, RabbitMQ, OAuth2, Stripe, LiqPay, email',
  },
  {
    name: 'Data',
    detail: 'MSSQL, Azure SQL, PostgreSQL, MySQL, SQLite, MongoDB, Redis, Elasticsearch, MinIO',
  },
  {
    name: 'Observability',
    detail: 'OpenTelemetry, Prometheus, Grafana, Application Insights, Kibana',
  },
  { name: 'Languages', detail: 'TypeScript, JavaScript, SQL, PHP, Python, C, C++' },
  {
    name: 'Web',
    detail:
      'Vue, AngularJS, jQuery, Bootstrap, HTML, CSS, PWA, Web Workers, Chrome extensions, Vitest, Playwright, WordPress, nopCommerce',
  },
  {
    name: 'Desktop, mobile, industrial',
    detail: 'WPF, WinForms, .NET MAUI, Xamarin, PLC, Bluetooth, LoRa',
  },
  { name: 'University', detail: 'C, C++, MATLAB, VHDL' },
];
