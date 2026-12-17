import { Link } from 'react-router';

import { useT } from '@/shared/i18n';
import { GlassCard, Icon } from '@/shared/ui';

import s from './NotFoundPage.module.scss';

export function NotFoundPage() {
  const t = useT();
  return (
    <GlassCard className={s.card}>
      <Icon name='cloud' size={72} />
      <title>404 · Glasscast</title>
      <h1>404</h1>
      <p>{t('notFound.title')}</p>
      <Link to='/'>{t('notFound.back')}</Link>
    </GlassCard>
  );
}
