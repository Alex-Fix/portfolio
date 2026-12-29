import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { Os } from '../../os/os';
import { Analytics } from '../../shared/analytics';
import { scrollProgress } from '../../shared/scroll-progress';

/** The same condition as in try-os.scss: room for the desktop to open out of the laptop. */
const SCROLLS = '(min-height: 36rem) and (prefers-reduced-motion: no-preference)';

/** The tilted laptop that opens into AlexOS while the page scrolls. */
@Component({
  selector: 'app-try-os',
  imports: [Os],
  templateUrl: './try-os.html',
  styleUrl: './try-os.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.--p]': 'progress()' },
})
export class TryOs {
  protected readonly progress = signal(1);
  /** Inside AlexOS: it takes clicks and keys, and the site's own bar steps aside. */
  protected readonly live = signal(false);
  protected readonly scrolls = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly document = inject(DOCUMENT);
  private readonly analytics = inject(Analytics);
  /** Set by the Open button: focus goes into AlexOS once it has opened. */
  private entering = false;

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const query = window.matchMedia(SCROLLS);
      const update = () => {
        const { top, bottom, height } = this.host.getBoundingClientRect();
        const view = window.innerHeight;
        // The desktop is fully open after the first 60% of the way.
        const progress = query.matches ? Math.min(1, scrollProgress(top, height, view) / 0.6) : 1;
        const inside = query.matches && progress > 0.98 && bottom >= view - 2;
        this.scrolls.set(query.matches);
        this.progress.set(progress);
        this.live.set(query.matches ? inside : top < view / 2 && bottom > view / 2);
        this.document.body.classList.toggle('in-os', inside);
        if (inside) this.analytics.alexOsOpened();
        if (inside && this.entering) {
          this.entering = false;
          setTimeout(() => this.focus('app-os'));
        }
      };
      update();
      query.addEventListener('change', update);
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      destroy.onDestroy(() => {
        this.document.body.classList.remove('in-os');
        query.removeEventListener('change', update);
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      });
    });
  }

  /** For keyboard and for anyone who would rather not scroll there. */
  protected enter(): void {
    const top = this.host.getBoundingClientRect().top + window.scrollY;
    const distance = this.host.offsetHeight - window.innerHeight;
    this.entering = true;
    window.scrollTo({ top: top + distance * 0.8, behavior: 'smooth' });
  }

  protected leave(): void {
    this.document.getElementById('highlights')?.scrollIntoView({ behavior: 'smooth' });
    this.focus('#highlights');
  }

  private focus(selector: string): void {
    const target = this.document.querySelector<HTMLElement>(selector);
    if (target && !target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target?.focus({ preventScroll: true });
  }
}
