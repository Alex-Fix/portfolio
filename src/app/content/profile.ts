export const profile = {
  name: 'Alex Papish',
  fullName: 'Alex (Oleksandr) Papish',
  jobTitle: 'Software Engineer',
  headline:
    'Software Engineer | Agentic Development · .NET · Angular · DevOps | Laboratory Automation',
  tagline: 'From design to deployment.',
  location: 'Teesside, UK',
  languages: ['Ukrainian', 'English'],
  homelab:
    'A three-node Proxmox cluster on old laptops, managed with Terraform, Ansible and GitOps.',
  siteUrl: 'https://alexfix.dev/',
  email: 'oleksandr.papish02052001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alex-papish',
  github: 'https://github.com/Alex-Fix',
  cvFile: 'Alex-Papish-CV.pdf',
  /** The first `aboutLead` paragraphs show at once, the rest sit behind "Read more". */
  aboutLead: 2,
  about: [
    'I design and build software that people rely on every day, currently laboratory automation for the pharmaceutical industry at Labman Automation, where I help shape the team’s technical direction.',
    'Over six years I have built Bluetooth timing for races of around 250 athletes, scaled an online shop to 100,000 products, and created a product sync from scratch that covers 50,000+ items in four countries.',
    'My core stack is .NET, Angular and DevOps.',
    'I enjoy software design: clear systems, and shared libraries that let a team move faster. I ran DevOps on every previous project, and I now develop with teams of AI agents.',
    'In my own time I build privacy-first tools that keep your data on your own device or server.',
  ],
} as const;
