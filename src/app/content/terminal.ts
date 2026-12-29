import { profile } from './profile';

export const terminal: { text: string; highlight?: string }[] = [
  { text: '$ whoami' },
  { highlight: profile.name.toLowerCase(), text: ` · ${profile.jobTitle.toLowerCase()}` },
  { text: '$ cat values.txt' },
  { text: 'your data stays yours' },
  { text: '$ sudo open ./portfolio' },
];
