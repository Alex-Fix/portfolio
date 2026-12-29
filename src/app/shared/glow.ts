import { Directive, ElementRef, inject } from '@angular/core';

/** A gold light that follows the pointer across a tile (styled by `.glow` in styles.scss). */
@Directive({
  selector: '[appGlow]',
  host: { class: 'glow', '(pointermove)': 'follow($event)' },
})
export class Glow {
  private readonly tile = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected follow(event: PointerEvent): void {
    const box = this.tile.getBoundingClientRect();
    this.tile.style.setProperty('--x', `${event.clientX - box.left}px`);
    this.tile.style.setProperty('--y', `${event.clientY - box.top}px`);
  }
}
