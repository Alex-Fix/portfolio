import { TestBed } from '@angular/core/testing';
import { profile } from '../../content/profile';
import { Hero } from './hero';

describe('Hero', () => {
  it('shows the tagline, name and headline', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent?.trim()).toBe(profile.tagline);
    expect(el.textContent?.toLowerCase()).toContain(profile.name.toLowerCase());
    expect(el.textContent).toContain(profile.headline);
  });
});
