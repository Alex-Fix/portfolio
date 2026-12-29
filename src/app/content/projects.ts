export interface Project {
  name: string;
  description: string;
  /** What the card says, where it says more than the short description. */
  card?: string;
  tags: string[];
  links: { label: string; url: string }[];
  image?: string;
  icon: string;
}

export const projects: Project[] = [
  {
    name: 'Morph',
    icon: 'icons/morph.svg',
    description: '30+ file tools that run on your device. Nothing is uploaded.',
    card: '30+ file tools that run on your device. Angular and .NET, offline, nine languages.',
    tags: ['Angular', '.NET', 'Offline', '9 languages'],
    links: [
      { label: 'Open', url: 'https://morph.alexfix.dev' },
      {
        label: 'Chrome Web Store',
        url: 'https://chromewebstore.google.com/detail/morph/mhjaaekinpgomcahnpajockmnbookajk',
      },
      { label: 'Code', url: 'https://github.com/Alex-Fix/morph' },
    ],
    image: 'img/morph.webp',
  },
  {
    name: 'drift',
    icon: 'icons/drift.svg',
    description: 'Send the video in your browser to your TV.',
    card: 'Send the video in your browser to your TV. AirPlay, Chromecast, Android TV.',
    tags: ['AirPlay', 'Chromecast', 'Android TV'],
    links: [
      {
        label: 'Chrome Web Store',
        url: 'https://chromewebstore.google.com/detail/drift/oggklijkemjdmchnglnfodcbicpjcmdn',
      },
      { label: 'Code', url: 'https://github.com/Alex-Fix/drift' },
    ],
    image: 'img/drift.webp',
  },
  {
    name: 'Cipheroom',
    icon: 'icons/cipher.svg',
    description: 'Video calls your own server can’t watch. In early development.',
    card: 'Video calls your own server can’t watch. End-to-end encrypted. In early development.',
    tags: ['End-to-end encrypted', 'Self-hosted', 'AGPL-3.0'],
    links: [{ label: 'Code', url: 'https://github.com/Alex-Fix/cipheroom' }],
    image: 'img/cipheroom.webp',
  },
  {
    name: 'linq-to-rest',
    icon: 'icons/linq.svg',
    description: 'Write LINQ on the client, run it on EF Core on the server.',
    tags: ['C#', 'EF Core', 'MIT'],
    links: [{ label: 'Code', url: 'https://github.com/Alex-Fix/linq-to-rest' }],
    image: 'img/linq.webp',
  },
];

export const highlights = [
  {
    figure: '250',
    title: 'Live race timing.',
    text: 'About 250 athletes in one race, detected over Bluetooth.',
  },
  { figure: '6+', title: 'Experience.', text: 'Years of building commercial software.' },
  { figure: '1→6', title: 'Solo to team.', text: 'From one person to six.' },
  { figure: '100k', title: 'Big catalogues.', text: 'Products handled by one shop.' },
  { figure: '2', title: 'In the store.', text: 'Two Chrome extensions.' },
];
