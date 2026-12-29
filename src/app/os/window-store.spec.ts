import { WindowStore } from './window-store';

const desktop = { width: 1280, height: 800 };

describe('WindowStore', () => {
  it('opens a window once and brings it forward on the next open', () => {
    const store = new WindowStore();
    store.open('about', desktop);
    store.open('cv', desktop);
    expect(store.front()).toBe('cv');

    store.open('about', desktop);
    expect(store.windows().length).toBe(2);
    expect(store.front()).toBe('about');
  });

  it('keeps a window inside a small desktop', () => {
    const store = new WindowStore();
    store.open('morph', { width: 390, height: 700 });
    const [window] = store.windows();

    expect(window.x + window.width).toBeLessThanOrEqual(390);
    expect(window.height).toBeLessThanOrEqual(570);
  });

  it('minimises, restores and closes', () => {
    const store = new WindowStore();
    store.open('mail', desktop);
    store.minimise('mail');
    expect(store.front()).toBeUndefined();

    store.open('mail', desktop);
    expect(store.front()).toBe('mail');
    store.close('mail');
    expect(store.windows()).toEqual([]);
  });
});

describe('WindowStore bounds', () => {
  it('keeps a title bar reachable when dragged away or when the desktop shrinks', () => {
    const store = new WindowStore();
    store.open('about', desktop);
    store.move('about', 5000, 5000, desktop);
    expect(store.windows()[0]).toMatchObject({ x: 1160, y: 752 });

    store.fit({ width: 900, height: 600 });
    expect(store.windows()[0]).toMatchObject({ x: 780, y: 552 });
  });

  it('resizes within limits, maximises and hides all', () => {
    const store = new WindowStore();
    store.open('about', desktop);
    store.resize('about', 10, 10);
    store.toggleMaximised('about');
    store.minimiseAll();

    expect(store.windows()[0]).toMatchObject({
      width: 300,
      height: 160,
      maximised: true,
      minimised: true,
    });
  });
});
