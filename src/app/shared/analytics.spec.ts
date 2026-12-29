import { profile } from '../content/profile';
import { linkEvent } from './analytics';

describe('linkEvent', () => {
  it('names the CV, contact and project links', () => {
    expect(linkEvent(profile.cvFile)).toEqual(['cv_download']);
    expect(linkEvent(`mailto:${profile.email}`)).toEqual(['contact_click', { method: 'email' }]);
    expect(linkEvent(profile.github)).toEqual(['contact_click', { method: 'github' }]);
    expect(linkEvent('https://morph.alexfix.dev')).toEqual([
      'project_click',
      { link: 'https://morph.alexfix.dev' },
    ]);
  });

  it('ignores links within the page', () => {
    expect(linkEvent('#work')).toBeNull();
    expect(linkEvent('')).toBeNull();
  });
});
