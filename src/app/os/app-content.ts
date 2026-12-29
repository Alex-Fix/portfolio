import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { education, jobs } from '../content/experience';
import { history } from '../content/history';
import { profile } from '../content/profile';
import { projects } from '../content/projects';
import { agentic, coreSkills, otherSkills } from '../content/skills';
import { AppId, apps } from './apps';
import { answer, run } from './assistant';

export const wallpapers = [
  ['#0d0a03', '#8a6414', '#3a2c08', '#a8802c'],
  ['#04121f', '#0a84ff', '#30d5c8', '#5e5ce6'],
  ['#1a0610', '#ff375f', '#ff9f0a', '#bf5af2'],
  ['#050505', '#333333', '#555555', '#222222'],
];

const projectApps: Partial<Record<AppId, string>> = {
  morph: 'Morph',
  drift: 'drift',
  cipher: 'Cipheroom',
  linq: 'linq-to-rest',
};

/** What is inside one window. */
@Component({
  selector: 'app-os-content',
  templateUrl: './app-content.html',
  styleUrl: './app-content.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppContent {
  readonly app = input.required<AppId>();
  readonly openApp = output<AppId>();
  readonly wallpaper = output<string[]>();
  readonly light = output<boolean>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly profile = profile;
  protected readonly entries = [...jobs, ...education];
  protected readonly skills = [agentic, ...coreSkills, ...otherSkills];
  protected readonly history = history;
  protected readonly wallpapers = wallpapers;
  protected readonly files = (['morph', 'drift', 'cipher', 'linq', 'cv', 'skills'] as const).map(
    (id) => apps.find((item) => item.id === id)!,
  );
  protected readonly questions = ['What is Morph?', 'Which stack?', 'Why privacy?', 'Show the CV'];
  protected readonly project = computed(() =>
    projects.find((item) => item.name === projectApps[this.app()]),
  );

  protected readonly chat = signal([{ mine: false, text: 'Hi! Ask me about my work.' }]);
  protected readonly output = signal('~ % help\n' + run('help').text + '\n');

  protected ask(field: HTMLInputElement | string): void {
    const question = (typeof field === 'string' ? field : field.value).trim();
    if (!question) return;
    if (typeof field !== 'string') field.value = '';
    const reply = answer(question);
    this.chat.update((all) => [
      ...all,
      { mine: true, text: question },
      { mine: false, text: reply.text },
    ]);
    this.toNewest();
    if (reply.open) this.openApp.emit(reply.open);
  }

  protected command(field: HTMLInputElement): void {
    const reply = run(field.value);
    this.output.update((all) => `${all}~ % ${field.value}\n${reply.text}\n`);
    field.value = '';
    this.toNewest();
    if (reply.open) this.openApp.emit(reply.open);
  }

  /** Keeps the input and the latest lines in view inside the window. */
  private toNewest(): void {
    setTimeout(() => {
      const body = this.host.parentElement;
      if (body) body.scrollTop = body.scrollHeight;
    });
  }
}
