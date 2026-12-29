import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../content/profile';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly profile = profile;
  protected readonly lead = profile.about.slice(0, profile.aboutLead);
  protected readonly more = profile.about.slice(profile.aboutLead);
}
