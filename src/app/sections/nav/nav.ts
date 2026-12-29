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
    { id: 'work', label: 'Work' },
    { id: 'alexos', label: 'AlexOS' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];
}
