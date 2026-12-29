import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../content/profile';
import { terminal } from '../../content/terminal';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly profile = profile;
  protected readonly lines = terminal;
}
