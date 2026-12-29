import { scrollProgress } from './scroll-progress';

describe('scrollProgress', () => {
  it('goes from 0 to 1 while the section passes', () => {
    expect(scrollProgress(100, 2000, 800)).toBe(0);
    expect(scrollProgress(-600, 2000, 800)).toBe(0.5);
    expect(scrollProgress(-5000, 2000, 800)).toBe(1);
  });

  it('is complete when the section fits the screen', () => {
    expect(scrollProgress(0, 500, 800)).toBe(1);
  });
});
