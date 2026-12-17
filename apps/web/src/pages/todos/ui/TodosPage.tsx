import { useT } from '@/shared/i18n';
import { useBackdropMood, type Mood } from '@/shared/ui';
import { TodoBoard } from '@/widgets/todo-board';

import s from './TodosPage.module.scss';

const MOOD: Mood = ['#10b981', '#0e7490', '#4f46e5'];

export function TodosPage() {
  const t = useT();
  useBackdropMood(MOOD);
  return (
    <div className={s.page}>
      <title>{`${t('todos.title')} · Glasscast`}</title>
      <header>
        <h1>{t('todos.title')}</h1>
        <p>{t('todos.subtitle')}</p>
      </header>
      <TodoBoard />
    </div>
  );
}
