import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { cores, powerOrder } from '../../content/chip';
import { scrollProgress } from '../../shared/scroll-progress';

/** The same condition as in chip.scss: room enough for the whole chip, and motion is welcome. */
const SCROLLS = '(min-height: 36rem) and (prefers-reduced-motion: no-preference)';

@Component({
  selector: 'app-chip',
  templateUrl: './chip.html',
  styleUrl: './chip.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.scrolls]': 'scrolls()',
    '[style.--p]': 'progress()',
  },
})
export class Chip {
  protected readonly cores = cores;
  /** Off on short screens and with reduced motion: every core is then lit. */
  protected readonly scrolls = signal(false);
  protected readonly progress = signal(1);
  protected readonly picked = signal('Click any core.');
  private readonly count = computed(() => Math.min(cores.length, Math.floor(this.progress() * 12)));
  protected readonly lit = computed(() => new Set(powerOrder.slice(0, this.count())));
  protected readonly status = computed(() => {
    const count = this.count();
    if (!count) return 'Scroll to power on.';
    return `${count}-core. ${count === cores.length ? 'All systems go.' : 'Powering on…'}`;
  });

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);

    afterNextRender(() => {
      const query = window.matchMedia(SCROLLS);
      const update = () => {
        this.scrolls.set(query.matches);
        const { top, height } = host.getBoundingClientRect();
        this.progress.set(query.matches ? scrollProgress(top, height, window.innerHeight) : 1);
      };
      update();
      query.addEventListener('change', update);
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      destroy.onDestroy(() => {
        query.removeEventListener('change', update);
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      });
    });
  }
}
