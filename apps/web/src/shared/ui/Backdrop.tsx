import { useEffect, useSyncExternalStore } from 'react';
import s from './ui.module.css';

/** Three colors behind the glass. Pages set them; the glass itself stays neutral white. */
export type Mood = readonly [string, string, string];

const DEFAULT_MOOD: Mood = ['#0ea5e9', '#6366f1', '#06b6d4'];

let mood: Mood = DEFAULT_MOOD;
const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** Sets the background mood while the calling component is mounted. */
export function useBackdropMood(next: Mood | undefined) {
  const key = next?.join();
  useEffect(() => {
    if (!next) return;
    mood = next;
    listeners.forEach((l) => l());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the joined key is the real dependency
  }, [key]);
}

export function Backdrop() {
  const [a, b, c] = useSyncExternalStore(subscribe, () => mood);
  return (
    <div className={s.backdrop} aria-hidden>
      <div className={s.blob} style={{ background: a }} />
      <div className={s.blob} style={{ background: b }} />
      <div className={s.blob} style={{ background: c }} />
      <div className={s.grain} />
    </div>
  );
}
