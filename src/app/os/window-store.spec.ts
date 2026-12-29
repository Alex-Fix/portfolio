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
