import { NavLink } from 'react-router';

import { InstallButton } from '@/features/install-app';
import { LanguageSelect } from '@/features/switch-language';
import { ThemeToggle } from '@/features/toggle-theme';
import { UnitsToggle } from '@/features/toggle-units';
import { featureEnabled, type Feature } from '@/shared/config';
import { useT, type MessageKey } from '@/shared/i18n';

import s from './AppHeader.module.scss';

const LINKS: { to: string; label: MessageKey; feature?: Feature }[] = [
  { to: '/', label: 'nav.weather' },
  { to: '/todos', label: 'nav.todos', feature: 'todos' },
  { to: '/anime', label: 'nav.anime', feature: 'anime' },
];

export function AppHeader() {
  const t = useT();
  return (
    <header className={s.header}>
      <NavLink to='/' className={s.brand} aria-label='Glasscast'>
        <img src='/favicon.svg' alt='' width={32} height={32} />
        <span>Glasscast</span>
      </NavLink>
      <nav aria-label={t('nav.main')} className={s.nav}>
        {LINKS.filter((l) => !l.feature || featureEnabled(l.feature)).map((l) => (
          <NavLink key={l.to} to={l.to} end className={({ isActive }) => (isActive ? `${s.link} ${s.active}` : s.link)}>
            {t(l.label)}
          </NavLink>
        ))}
      </nav>
      <div className={s.prefs}>
        <LanguageSelect />
        <UnitsToggle />
        <ThemeToggle />
        <InstallButton />
      </div>
    </header>
  );
}
