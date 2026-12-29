import { ChangeDetectionStrategy, Component } from '@angular/core';
import { agentic, coreSkills, otherSkills } from '../../content/skills';

@Component({
  selector: 'app-skills',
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
