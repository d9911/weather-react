import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from './Icon';
import s from './ui.module.css';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'glass';
  icon?: IconName;
};

/** Text button. Pass `aria-label` and no children for an icon-only button. */
export function Button({ variant = 'glass', icon, className, children, type = 'button', ...rest }: Props) {
  const cls = [s.button, s[variant], !children && s.iconOnly, className].filter(Boolean).join(' ');
  return (
    <button type={type} className={cls} {...rest}>
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}
