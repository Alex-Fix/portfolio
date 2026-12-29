import { DOCUMENT, Injectable, afterNextRender, inject, signal } from '@angular/core';
import { profile } from '../content/profile';
import { projects } from '../content/projects';

export type Choice = 'granted' | 'denied';
type Params = Record<string, string>;
type GaWindow = Window & { dataLayer?: unknown[] } & Record<string, unknown>;

const KEY = 'analytics-consent';
/** An answer is asked for again after six months. */
const LASTS = 182 * 24 * 60 * 60 * 1000;
const projectUrls = new Set(projects.flatMap((project) => project.links.map((link) => link.url)));

/** The event a followed link counts as, if any. */
export function linkEvent(href: string): [string, Params?] | null {
  if (href === profile.cvFile) return ['cv_download'];
  if (href.startsWith('mailto:')) return ['contact_click', { method: 'email' }];
  if (href === profile.linkedin) return ['contact_click', { method: 'linkedin' }];
  if (href === profile.github) return ['contact_click', { method: 'github' }];
  if (projectUrls.has(href)) return ['project_click', { link: href }];
  return null;
}

/**
 * Google Analytics, only for visitors who accept it. Nothing is requested from Google and no
 * cookie is set before that. It is off altogether while the `ga-id` meta tag is empty.
 */
@Injectable({ providedIn: 'root' })
export class Analytics {
  private readonly document = inject(DOCUMENT);
  private id = '';
  private loaded = false;
  private opened = false;

  readonly enabled = signal(false);
  readonly choice = signal<Choice | null>(null);
  /** The question is on screen: no answer yet, or the visitor asked to change it. */
  readonly asking = signal(false);

  constructor() {
    afterNextRender(() => {
      this.id = this.document.querySelector<HTMLMetaElement>('meta[name="ga-id"]')?.content ?? '';
      if (!this.id) return;
      this.enabled.set(true);
      const stored = this.read();
      this.choice.set(stored);
      this.asking.set(stored === null);
      if (stored === 'granted') this.start();
      else this.stop();
      // An answer given or removed in another tab applies here too.
      window.addEventListener('storage', (change) => {
        if (change.key !== KEY && change.key !== null) return;
        const choice = this.read();
        this.choice.set(choice);
        this.asking.set(choice === null);
        if (choice === 'granted') this.start();
        else this.stop();
      });
      this.document.addEventListener('click', (event) => this.clicked(event));
    });
  }

  choose(choice: Choice): void {
    this.choice.set(choice);
    this.asking.set(false);
    try {
      localStorage.setItem(KEY, `${choice}:${Date.now()}`);
    } catch {
      // Storage is blocked: the answer lasts for this visit only.
    }
    if (choice === 'granted') this.start();
    else this.stop();
  }

  /** Counted once per visit. */
  alexOsOpened(): void {
    if (!this.opened) this.opened = this.event('alexos_open');
  }

  private event(name: string, params: Params = {}): boolean {
    if (!this.loaded || this.choice() !== 'granted') return false;
    this.gtag('event', name, params);
    return true;
  }

  private clicked(click: Event): void {
    const target = click.target as Element;
    if (target.closest('app-os')) this.alexOsOpened();
    const found = linkEvent(target.closest('a')?.getAttribute('href') ?? '');
    if (found) this.event(...found);
  }

  private start(): void {
    const window_ = window as unknown as GaWindow;
    window_[`ga-disable-${this.id}`] = false;
    if (this.loaded) return;
    this.loaded = true;
    window_.dataLayer ??= [];
    this.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    this.gtag('js', new Date());
    this.gtag('config', this.id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      // Cookies for this host only, so the other alexfix.dev sites never receive them.
      cookie_domain: 'none',
    });
    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(this.id)}`;
    this.document.head.append(script);
  }

  /** Stops sending and removes the cookies Google has set. */
  private stop(): void {
    (window as unknown as GaWindow)[`ga-disable-${this.id}`] = true;
    const host = location.hostname.split('.');
    const domains = ['', ...host.map((_, i) => `; domain=.${host.slice(i).join('.')}`)];
    for (const cookie of this.document.cookie.split('; ')) {
      const name = cookie.split('=')[0];
      if (!/^_ga(_|$)/.test(name)) continue;
      for (const domain of domains) this.document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  private gtag(..._command: unknown[]): void {
    // Google's script reads `arguments` objects from this queue, not arrays.
    // eslint-disable-next-line prefer-rest-params
    (window as unknown as GaWindow).dataLayer?.push(arguments);
  }

  private read(): Choice | null {
    try {
      const [value, at] = localStorage.getItem(KEY)?.split(':') ?? [];
      if (value !== 'granted' && value !== 'denied') return null;
      return Date.now() - Number(at) < LASTS ? value : null;
    } catch {
      return null;
    }
  }
}
