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

  /** The glow on a tile follows the pointer. */
  protected light(event: PointerEvent): void {
    const tile = event.currentTarget as HTMLElement;
    const box = tile.getBoundingClientRect();
    tile.style.setProperty('--x', `${event.clientX - box.left}px`);
    tile.style.setProperty('--y', `${event.clientY - box.top}px`);
  }
}
