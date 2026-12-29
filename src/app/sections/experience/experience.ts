import { ChangeDetectionStrategy, Component } from '@angular/core';
import { education, jobs } from '../../content/experience';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly entries = [...jobs, ...education];
}
