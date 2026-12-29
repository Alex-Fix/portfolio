import { TestBed } from '@angular/core/testing';
import { profile } from '../../content/profile';
import { About } from './about';

describe('About', () => {
  it('shows the first paragraphs and keeps the rest behind "Read more"', async () => {
    const fixture = TestBed.createComponent(About);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const hidden = el.querySelectorAll('details p');

    expect(el.querySelectorAll('.text > p').length).toBe(profile.aboutLead);
    expect(hidden.length).toBe(profile.about.length - profile.aboutLead);
    expect(el.querySelector('details')?.open).toBe(false);
  });
});
