import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { profile } from '../../content/profile';
import { Analytics } from '../../shared/analytics';

/** The privacy notice, shown while analytics is configured. */
@Component({
  selector: 'app-privacy',
  templateUrl: './privacy.html',
  styleUrl: './privacy.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Privacy {
  protected readonly analytics = inject(Analytics);
  protected readonly profile = profile;
}
