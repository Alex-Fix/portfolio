// Ships the third-party licence notices with the static site.
import { copyFileSync, rmSync, writeFileSync } from 'node:fs';
import { education, jobs } from '../src/app/content/experience.ts';
import { profile } from '../src/app/content/profile.ts';
import { projects } from '../src/app/content/projects.ts';
import { agentic, coreSkills, otherSkills } from '../src/app/content/skills.ts';

copyFileSync('dist/3rdpartylicenses.txt', 'dist/site/3rdpartylicenses.txt');

// The client-only fallback page is not used by a prerendered one-page site.
rmSync('dist/site/index.csr.html', { force: true });

// The profile for AI tools comes from the same content as the page.
const skills = [agentic, ...coreSkills, ...otherSkills];
writeFileSync(
  'dist/site/llms.txt',
  `# ${profile.name}

> ${profile.headline}

${profile.fullName}, ${profile.location}. Languages: ${profile.languages.join(', ')}.

${profile.about.join('\n\n')}

## Experience

${[...jobs, ...education].map((job) => `- ${job.period}: ${job.role}, ${job.company}. ${job.summary}`).join('\n')}

## Skills

${skills.map((skill) => (skill.detail ? `- ${skill.name}: ${skill.detail}` : `- ${skill.name}`)).join('\n')}

## Projects

${projects.map((project) => `- [${project.name}](${project.links[0].url}): ${project.description}`).join('\n')}

## Links

- [Website](${profile.siteUrl})
- [LinkedIn](${profile.linkedin})
- [GitHub](${profile.github})
- [CV](${profile.siteUrl}${profile.cvFile})
`,
);
