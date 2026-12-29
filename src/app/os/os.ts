import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { history } from '../content/history';
import { profile } from '../content/profile';
import { AppContent, wallpapers } from './app-content';
import { AppId, appById, apps, dockApps } from './apps';
import { OsWindow, WindowStore } from './window-store';

interface MenuItem {
  label: string;
  run: () => void;
}

const tour: [AppId, string][] = [
  ['about', 'Hi. This is me in one window.'],
  ['morph', 'Morph: my biggest project. 30+ tools, nothing uploaded.'],
  ['drift', 'drift: browser video on your TV.'],
  ['git', 'The story as a commit history.'],
  ['cv', 'The whole story, on one page.'],
  ['mail', 'That’s the tour. Say hello.'],
];

/** AlexOS: a small desktop built from the same content as the page. */
@Component({
  selector: 'app-os',
  imports: [AppContent],
  templateUrl: './os.html',
  styleUrls: ['./os.scss', './os-window.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    tabindex: '-1',
    '[class.idle]': '!live()',
    '[class.light]': 'light()',
    '[class.compact]': 'compact()',
    '[style.--w0]': 'wall()[0]',
    '[style.--w1]': 'wall()[1]',
    '[style.--w2]': 'wall()[2]',
    '[style.--w3]': 'wall()[3]',
    '(keydown)': 'key($event)',
    '(pointerdown)': 'outside($event)',
  },
})
export class Os {
  /** True once the visitor is inside: the lock screen goes away. */
  readonly live = input(false);

  protected readonly profile = profile;
  protected readonly latest = history[0].message;
  private readonly injector = inject(Injector);
  protected readonly dock = dockApps;
  protected readonly homeApps = apps;
  protected readonly store = new WindowStore();
  protected readonly light = signal(false);
  protected readonly wall = signal(wallpapers[0]);
  protected readonly compact = signal(false);
  protected readonly locked = signal(true);
  protected readonly menu = signal<'os' | 'go' | 'file' | 'view' | null>(null);
  protected readonly spotlight = signal(false);
  protected readonly query = signal('');
  protected readonly selected = signal(0);
  protected readonly step = signal(-1);
  protected readonly time = signal('');
  /** The clock widget's hands, in degrees: hours, minutes, seconds. */
  protected readonly hands = signal([0, 0, 0]);
  protected readonly welcome = signal(false);
  protected readonly tourText = computed(() =>
    this.step() < 0 ? '' : `${this.step() + 1}/${tour.length} · ${tour[this.step()][1]}`,
  );
  protected readonly opened = computed(
    () => new Set(this.store.windows().map((window) => window.id)),
  );
  protected readonly lastStep = computed(() => this.step() === tour.length - 1);
  protected readonly hits = computed(() => {
    const query = this.query().trim().toLowerCase();
    return apps
      .filter((app) => `${app.label} ${app.title}`.toLowerCase().includes(query))
      .slice(0, 6);
  });
  protected readonly menus: Record<'os' | 'go' | 'file' | 'view', MenuItem[]> = {
    os: [
      { label: 'Guided tour', run: () => this.startTour() },
      { label: 'Ask Alex', run: () => this.open('ask') },
      { label: 'About Alex', run: () => this.open('about') },
      { label: 'Settings…', run: () => this.open('settings') },
      { label: 'Lock screen', run: () => this.locked.set(true) },
    ],
    go: [
      { label: 'Projects', run: () => this.open('work') },
      { label: 'Skills', run: () => this.open('skills') },
      { label: 'CV', run: () => this.open('cv') },
      { label: 'Contact', run: () => this.open('mail') },
    ],
    file: [
      { label: 'Open CV.pdf', run: () => this.open('cv') },
      { label: 'New Terminal', run: () => this.open('term') },
    ],
    view: [
      { label: 'Light / Dark', run: () => this.light.update((light) => !light) },
      { label: 'Spotlight', run: () => this.search() },
      { label: 'Hide all windows', run: () => this.store.minimiseAll() },
    ],
  };
  protected readonly menuNames = [
    { id: 'os', label: '⌘', name: 'AlexOS menu' },
    { id: 'go', label: 'Portfolio', name: 'Portfolio menu' },
    { id: 'file', label: 'File', name: 'File menu' },
    { id: 'view', label: 'View', name: 'View menu' },
  ] as const;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly searchField = viewChild<ElementRef<HTMLInputElement>>('searchField');
  private welcomed = false;

  constructor() {
    const destroy = inject(DestroyRef);
    effect(() => {
      if (this.live()) untracked(() => this.unlock());
    });
    effect(() => this.searchField()?.nativeElement.focus({ preventScroll: true }));
    afterNextRender(() => {
      const size = new ResizeObserver(() => {
        this.compact.set(this.host.clientWidth <= 760);
        this.store.fit(this.desktop());
      });
      size.observe(this.host);
      const tick = () => {
        const now = new Date();
        this.time.set(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
        const [h, m, s] = [now.getHours(), now.getMinutes(), now.getSeconds()];
        this.hands.set([(h % 12) * 30 + m / 2, m * 6, s * 6]);
      };
      tick();
      const clock = setInterval(tick, 1000);
      destroy.onDestroy(() => {
        size.disconnect();
        clearInterval(clock);
      });
    });
  }

  protected app(window: OsWindow) {
    return appById(window.id);
  }

  protected open(id: AppId): void {
    this.menu.set(null);
    this.spotlight.set(false);
    this.store.open(id, this.desktop());
    this.focusSoon(`[data-app="${id}"]`);
  }

  protected close(id: AppId): void {
    this.store.close(id);
    this.focusFront();
  }

  protected minimise(id: AppId): void {
    this.store.minimise(id);
    this.focusFront();
  }

  /** The automatic unlock on arrival: it takes no focus away from the page. */
  protected unlock(): void {
    if (!this.locked()) return;
    this.locked.set(false);
    if (!this.welcomed && this.host.clientWidth > 760) {
      this.store.open('about', this.desktop());
      setTimeout(() => this.welcome.set(true), 900);
      setTimeout(() => this.welcome.set(false), 7000);
    }
    this.welcomed = true;
  }

  protected unlockByHand(): void {
    this.unlock();
    this.focusFront();
  }

  private desktop() {
    return { width: this.host.clientWidth, height: this.host.clientHeight };
  }

  /** What had focus is often gone after an action, so hand it on to something inside AlexOS. */
  private focusSoon(selector?: string): void {
    afterNextRender(
      () => {
        const target = selector ? this.host.querySelector<HTMLElement>(selector) : null;
        (target ?? this.host).focus({ preventScroll: true });
      },
      { injector: this.injector },
    );
  }

  private focusFront(): void {
    const front = this.store.front();
    this.focusSoon(front ? `[data-app="${front}"]` : undefined);
  }

  protected toggle(menu: 'os' | 'go' | 'file' | 'view'): void {
    this.menu.update((current) => (current === menu ? null : menu));
  }

  protected choose(item: MenuItem): void {
    this.menu.set(null);
    item.run();
  }

  protected search(): void {
    this.menu.set(null);
    this.query.set('');
    this.selected.set(0);
    this.spotlight.set(true);
  }

  protected type(value: string): void {
    this.query.set(value);
    this.selected.set(0);
  }

  protected startTour(): void {
    this.showStep(0);
  }

  protected showStep(step: number): void {
    if (step < 0 || step >= tour.length) {
      this.step.set(-1);
      this.focusFront();
      return;
    }
    this.step.set(step);
    this.store.minimiseAll();
    this.open(tour[step][0]);
  }

  /** Shortcuts work only while the keyboard is inside AlexOS. */
  protected key(event: KeyboardEvent): void {
    if (this.locked()) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.search();
    } else if (event.key === 'Escape') {
      if (this.spotlight()) this.closeSpotlight();
      else if (this.menu()) {
        this.menu.set(null);
        this.focusFront();
      } else {
        const front = this.store.front();
        if (front) this.close(front);
      }
    }
  }

  /** Arrows and Enter belong to the search field only, never to whatever else has focus. */
  protected searchKey(event: KeyboardEvent): void {
    const count = this.hits().length;
    if (event.key === 'ArrowDown') this.selected.update((i) => Math.min(count - 1, i + 1));
    else if (event.key === 'ArrowUp') this.selected.update((i) => Math.max(0, i - 1));
    else if (event.key === 'Enter' && count) this.open(this.hits()[this.selected()].id);
    else return;
    event.preventDefault();
  }

  protected closeSpotlight(): void {
    this.spotlight.set(false);
    this.focusFront();
  }

  /** A click or tap anywhere else puts Spotlight and the menus away. */
  protected outside(event: PointerEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.spotlight, .top')) this.spotlight.set(false);
    if (!target.closest('.menu, .top')) this.menu.set(null);
  }

  /** Dragging the title bar moves a window, dragging the corner resizes it. */
  protected drag(event: PointerEvent, window: OsWindow, mode: 'move' | 'resize'): void {
    if (
      event.button !== 0 ||
      window.maximised ||
      this.compact() ||
      (event.target as HTMLElement).closest('button')
    )
      return;
    const handle = event.currentTarget as HTMLElement;
    const start = { x: event.clientX, y: event.clientY };
    const move = (next: PointerEvent) => {
      const dx = next.clientX - start.x;
      const dy = next.clientY - start.y;
      if (mode === 'move') this.store.move(window.id, window.x + dx, window.y + dy, this.desktop());
      else this.store.resize(window.id, window.width + dx, window.height + dy);
    };
    const stop = () => {
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', stop);
      handle.removeEventListener('pointercancel', stop);
    };
    handle.setPointerCapture(event.pointerId);
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', stop);
    handle.addEventListener('pointercancel', stop);
  }

  /** The dock icons under the pointer grow. */
  protected magnify(event: PointerEvent | null): void {
    for (const icon of this.host.querySelectorAll<HTMLElement>('.dock img')) {
      if (!event || event.pointerType !== 'mouse') {
        icon.style.removeProperty('--s');
        continue;
      }
      const box = icon.getBoundingClientRect();
      const distance = Math.abs(event.clientY - box.y - box.height / 2);
      icon.style.setProperty('--s', `${44 + 18 * Math.max(0, 1 - distance / 120)}px`);
    }
  }
}
