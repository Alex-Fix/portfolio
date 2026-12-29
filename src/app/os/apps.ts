export type AppId =
  | 'about'
  | 'ask'
  | 'git'
  | 'work'
  | 'morph'
  | 'drift'
  | 'cipher'
  | 'linq'
  | 'term'
  | 'skills'
  | 'cv'
  | 'mail'
  | 'settings';

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface OsApp {
  id: AppId;
  title: string;
  label: string;
  rect: Rect;
}

const app = (
  id: AppId,
  label: string,
  title: string,
  [x, y, width, height]: [number, number, number, number],
): OsApp => ({ id, label, title, rect: { x, y, width, height } });

/** In dock order. linq-to-rest is last and sits only on the phone home screen and in Projects. */
export const apps: OsApp[] = [
  app('about', 'About', 'About Alex', [90, 60, 360, 480]),
  app('ask', 'Ask Alex', 'Ask Alex', [260, 90, 460, 480]),
  app('git', 'History', 'git log: career', [470, 60, 500, 560]),
  app('work', 'Projects', 'Projects', [410, 80, 620, 400]),
  app('morph', 'Morph', 'Morph', [150, 70, 860, 560]),
  app('drift', 'drift', 'drift', [220, 110, 760, 540]),
  app('cipher', 'Cipheroom', 'Cipheroom', [300, 150, 460, 320]),
  app('term', 'Terminal', 'alex: zsh', [120, 320, 540, 320]),
  app('skills', 'Skills', 'Skills', [500, 90, 480, 480]),
  app('cv', 'CV', 'CV.pdf: Preview', [330, 50, 640, 600]),
  app('mail', 'Mail', 'New Message', [420, 170, 460, 320]),
  app('settings', 'Settings', 'Settings', [520, 160, 420, 280]),
  app('linq', 'linq-to-rest', 'linq-to-rest', [360, 180, 520, 320]),
];

export const dockApps = apps.filter((item) => item.id !== 'linq');
export const appById = (id: AppId): OsApp => apps.find((item) => item.id === id)!;
