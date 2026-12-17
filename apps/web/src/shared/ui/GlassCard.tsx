import type { HTMLAttributes, ReactNode } from 'react';
import { useTilt } from '@/shared/lib';
import s from './ui.module.css';

type Props = HTMLAttributes<HTMLElement> & {
  heading?: ReactNode;
  /** 3D tilt that follows the pointer. Use on one or two hero cards, not on grids. */
  tilt?: boolean;
};

export function GlassCard({ heading, tilt, className, children, ...rest }: Props) {
  const tiltProps = useTilt<HTMLElement>();
  return (
    <section className={[s.card, className].filter(Boolean).join(' ')} {...(tilt ? tiltProps : {})} {...rest}>
      {heading && <h2 className={s.title}>{heading}</h2>}
      {children}
    </section>
  );
}
