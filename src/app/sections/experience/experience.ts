import { ChangeDetectionStrategy, Component } from '@angular/core';
import { education, jobs } from '../../content/experience';
import { profile } from '../../content/profile';
import { About } from '../about/about';

@Component({
  selector: 'app-experience',
  imports: [About],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly profile = profile;
  protected readonly entries = [...jobs, ...education];
}
