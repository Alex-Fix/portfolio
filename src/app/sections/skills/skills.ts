import { ChangeDetectionStrategy, Component } from '@angular/core';
import { agentic, coreSkills, otherSkills } from '../../content/skills';
import { Glow } from '../../shared/glow';

@Component({
  selector: 'app-skills',
  imports: [Glow],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly agentic = agentic;
  protected readonly groups = [
    { title: 'Core', skills: coreSkills },
    { title: 'Also', skills: otherSkills },
  ];
}
