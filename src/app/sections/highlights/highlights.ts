import { ChangeDetectionStrategy, Component } from '@angular/core';
import { highlights } from '../../content/projects';
import { Glow } from '../../shared/glow';

@Component({
  selector: 'app-highlights',
  imports: [Glow],
  templateUrl: './highlights.html',
  styleUrl: './highlights.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Highlights {
  protected readonly highlights = highlights;
}
