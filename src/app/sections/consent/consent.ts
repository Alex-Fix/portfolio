import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Analytics } from '../../shared/analytics';

/** Asks before any analytics. Both answers weigh the same. */
@Component({
  selector: 'app-consent',
  template: `@if (analytics.asking()) {
    <section class="consent" aria-label="Analytics cookies">
      <p>
        May I use Google Analytics to see how this site is used? It sets cookies.
        <a href="#privacy">Privacy</a>
      </p>
      <div>
        <button type="button" (click)="analytics.choose('granted')">Accept</button>
        <button type="button" (click)="analytics.choose('denied')">Decline</button>
      </div>
    </section>
  }`,
  styleUrl: './consent.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Consent {
  protected readonly analytics = inject(Analytics);
}
