import { ChangeDetectionStrategy, Component } from '@angular/core';
import { projects } from '../../content/projects';

@Component({
  selector: 'app-work',
  templateUrl: './work.html',
  styleUrl: './work.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Work {
  protected readonly projects = projects;
}
