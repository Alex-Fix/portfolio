import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './about/about';
import { Chip } from './chip/chip';
import { Consent } from './consent/consent';
import { Contact } from './contact/contact';
import { Experience } from './experience/experience';
import { Hero } from './hero/hero';
import { Highlights } from './highlights/highlights';
import { Nav } from './nav/nav';
import { Privacy } from './privacy/privacy';
import { Skills } from './skills/skills';
import { TryOs } from './try-os/try-os';
import { Work } from './work/work';

@Component({
  selector: 'app-home',
  imports: [
    About,
    Chip,
    Consent,
    Contact,
    Experience,
    Hero,
    Highlights,
    Nav,
    Privacy,
    Skills,
    TryOs,
    Work,
  ],
  template: `<a class="skip" href="#content">Skip to content</a>
    <app-consent />
    <app-nav />
    <main id="content" tabindex="-1">
      <app-hero />
      <app-chip />
      <app-work />
      <app-try-os />
      <app-highlights />
      <app-about />
      <app-experience />
      <app-skills />
    </main>
    <app-contact />
    <app-privacy />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
