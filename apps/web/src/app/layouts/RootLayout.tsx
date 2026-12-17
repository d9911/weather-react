import { useEffect } from 'react';
import { Outlet } from 'react-router';

import { useLocale, useT } from '@/shared/i18n';
import { themeStore } from '@/shared/lib';
import { Backdrop, Icon } from '@/shared/ui';
import { AppHeader } from '@/widgets/app-header';

export function RootLayout() {
  const t = useT();
  const locale = useLocale();
  const theme = themeStore.use();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.theme = theme;
  }, [locale, theme]);

  return (
    <>
      <Backdrop />
      <a className='skip-link' href='#main'>
        Skip to content
      </a>
      <AppHeader />
      <main id='main' className='container'>
        <Outlet />
      </main>
      <footer className='container footer'>
        <span>{t('footer.credits')}</span>
        <a href='https://github.com/d9911/weather-react' target='_blank' rel='noreferrer'>
          <Icon name='github' size={16} />
          d9911/weather-react
        </a>
      </footer>
    </>
  );
}
