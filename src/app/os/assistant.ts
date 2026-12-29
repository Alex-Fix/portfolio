import { profile } from '../content/profile';
import { AppId } from './apps';

export interface Answer {
  text: string;
  open?: AppId;
}

/** "Ask Alex" is a fixed list of answers: no model and no network. The first match wins. */
const answers: [RegExp, Answer][] = [
  [
    /homelab|proxmox|cluster/i,
    {
      text: 'A three-node Proxmox cluster on old laptops, managed with Terraform, Ansible and GitOps.',
    },
  ],
  [
    /stack|skill|\.net|c#|angular|typescript|devops|kubernetes|agent/i,
    {
      text: 'Core stack: .NET, Angular and DevOps, plus agentic development with teams of AI agents.',
      open: 'skills',
    },
  ],
  [
    /morph/i,
    {
      text: 'Morph is a browser toolbox with 30+ file tools. Everything runs on your device.',
      open: 'morph',
    },
  ],
  [
    /privacy|why/i,
    { text: 'Your files are your business. If the work can happen on your device, it should.' },
  ],
  [/drift|tv/i, { text: 'drift sends the video in your browser to your TV.', open: 'drift' }],
  [
    /cipher|call|encrypt/i,
    {
      text: 'Cipheroom: end-to-end encrypted video calls you host yourself. Early development.',
      open: 'cipher',
    },
  ],
  [/\bcv\b|resume|experience|job/i, { text: 'Opening my CV.', open: 'cv' }],
  [/hire|contact|reach|email/i, { text: `Email is the best way: ${profile.email}.`, open: 'mail' }],
];

export function answer(question: string): Answer {
  return (
    answers.find(([pattern]) => pattern.test(question))?.[1] ?? {
      text: 'I don’t have an answer for that yet. Try one of the buttons.',
    }
  );
}

const commands: Record<string, string> = {
  help: 'projects  skills  cv  contact  neofetch  sudo hire-me',
  projects: 'morph  drift  cipheroom  linq-to-rest',
  skills: 'C#  .NET  Angular  TypeScript  Docker  Kubernetes  AI agents',
  contact: `${profile.email}\nlinkedin.com/in/alex-papish`,
  neofetch: `OS: AlexOS\nHost: ${profile.name}\nShell: zsh\nUptime: 6+ years in software`,
  'sudo hire-me': 'Permission granted. ✨',
};

/** What the terminal prints for a command, and which app it opens. */
export function run(command: string): Answer {
  const name = command.trim().toLowerCase();
  if (name === 'cv') return { text: 'opening CV.pdf…', open: 'cv' };
  return { text: Object.hasOwn(commands, name) ? commands[name] : 'command not found' };
}
