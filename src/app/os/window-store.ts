import { computed, signal } from '@angular/core';
import { AppId, appById, Rect } from './apps';

export interface Size {
  width: number;
  height: number;
}

/** How much of a window must stay on the desktop, so it can still be dragged back. */
const GRIP = 120;

function reachable(window: Rect, x: number, y: number, desktop: Size): { x: number; y: number } {
  return {
    x: Math.max(GRIP - window.width, Math.min(x, desktop.width - GRIP)),
    y: Math.max(32, Math.min(y, desktop.height - 48)),
  };
}

export interface OsWindow extends Rect {
  id: AppId;
  z: number;
  minimised: boolean;
  maximised: boolean;
}

/** The open windows of one desktop: which they are, where, and which is in front. */
export class WindowStore {
  private z = 10;
  private readonly list = signal<OsWindow[]>([]);
  readonly windows = this.list.asReadonly();
  readonly front = computed(
    () =>
      this.list()
        .filter((w) => !w.minimised)
        .sort((a, b) => b.z - a.z)[0]?.id,
  );

  /** Opens an app, or brings its window back to the front and onto the desktop. */
  open(id: AppId, desktop: Size): void {
    if (this.list().some((w) => w.id === id)) {
      this.patch(id, { minimised: false, z: ++this.z });
      this.fit(desktop);
      return;
    }
    const { rect } = appById(id);
    const width = Math.min(rect.width, desktop.width - 16);
    const height = Math.min(rect.height, desktop.height - 130);
    const x = Math.max(8, Math.min(rect.x, desktop.width - width - 8));
    const y = Math.max(38, Math.min(rect.y, desktop.height - height - 90));
    this.list.update((all) => [
      ...all,
      { id, x, y, width, height, z: ++this.z, minimised: false, maximised: false },
    ]);
  }

  /** Pulls back every window whose title bar a smaller desktop would put out of reach. */
  fit(desktop: Size): void {
    this.list.update((all) => all.map((w) => ({ ...w, ...reachable(w, w.x, w.y, desktop) })));
  }

  focus(id: AppId): void {
    if (this.front() !== id) this.patch(id, { z: ++this.z });
  }

  close(id: AppId): void {
    this.list.update((all) => all.filter((w) => w.id !== id));
  }

  minimise(id: AppId): void {
    this.patch(id, { minimised: true });
  }

  minimiseAll(): void {
    this.list.update((all) => all.map((w) => ({ ...w, minimised: true })));
  }

  toggleMaximised(id: AppId): void {
    const current = this.list().find((w) => w.id === id);
    if (current) this.patch(id, { maximised: !current.maximised });
  }

  move(id: AppId, x: number, y: number, desktop: Size): void {
    const current = this.list().find((w) => w.id === id);
    if (current) this.patch(id, reachable(current, x, y, desktop));
  }

  resize(id: AppId, width: number, height: number): void {
    this.patch(id, { width: Math.max(300, width), height: Math.max(160, height) });
  }

  private patch(id: AppId, change: Partial<OsWindow>): void {
    this.list.update((all) => all.map((w) => (w.id === id ? { ...w, ...change } : w)));
  }
}
