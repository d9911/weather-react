import s from './Button.module.scss';
import { Icon, type IconName } from './Icon';

import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'glass';
  icon?: IconName;
};

export function Button({ variant = 'glass', icon, className, children, type = 'button', ...rest }: Props) {
  const cls = [s.button, s[variant], !children && s.iconOnly, className].filter(Boolean).join(' ');
  return (
    <button type={type} className={cls} {...rest}>
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}
