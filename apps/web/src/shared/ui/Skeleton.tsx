import type { CSSProperties } from 'react';
import s from './ui.module.css';

export function Skeleton({ height = '1rem', style }: { height?: CSSProperties['height']; style?: CSSProperties }) {
  return <div className={s.skeleton} style={{ height, ...style }} aria-hidden />;
}
