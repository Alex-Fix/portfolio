import { ChangeDetectionStrategy, Component } from '@angular/core';
import { highlights } from '../../content/projects';

@Component({
  selector: 'app-highlights',
  templateUrl: './highlights.html',
  styleUrl: './highlights.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Highlights {
  protected readonly highlights = highlights;
}
