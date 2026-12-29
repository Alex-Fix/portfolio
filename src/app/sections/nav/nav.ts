import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../content/profile';

@Component({
  selector: 'app-nav',
  template: `<nav aria-label="Sections">
    <a class="home" href="#top">{{ name }}</a>
    @for (link of links; track link.id) {
      <a [href]="'#' + link.id">{{ link.label }}</a>
    }
  </nav>`,
  styleUrl: './nav.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Nav {
  protected readonly name = profile.name;
  protected readonly links = [
    { id: 'chip', label: 'Chip' },
    { id: 'work', label: 'Work' },
    { id: 'alexos', label: 'Try AlexOS' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'experience', label: 'CV' },
    { id: 'contact', label: 'Contact' },
  ];
}
