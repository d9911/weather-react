import { useState } from 'react';
import { CreateTodoForm } from '@/features/create-todo';
import { DeleteTodoButton, TodoCheckbox } from '@/features/manage-todo';
import { TodoRow, useTodos } from '@/entities/todo';
import { useT } from '@/shared/i18n';
import { ErrorState, GlassCard, Segmented, Skeleton } from '@/shared/ui';
import s from './TodoBoard.module.css';

const FILTERS = ['all', 'active', 'done'] as const;
type Filter = (typeof FILTERS)[number];

export function TodoBoard() {
  const t = useT();
  const [filter, setFilter] = useState<Filter>('all');
  const { data: todos, isPending, isError, refetch } = useTodos();

  const visible = (todos ?? []).filter((td) => (filter === 'all' ? true : filter === 'done' ? td.done : !td.done));
  const left = (todos ?? []).filter((td) => !td.done).length;

  return (
    <GlassCard className={s.board}>
      <CreateTodoForm />
      <div className={s.toolbar}>
        <Segmented
          label={t('todos.title')}
          value={filter}
          onChange={setFilter}
          options={FILTERS.map((f) => ({ value: f, label: t(`todos.${f}`) }))}
        />
        {todos && <span className={s.counter}>{t('todos.left', { n: left })}</span>}
      </div>
      {isPending && (
        <div className={s.skeletons}>
          <Skeleton height="2.75rem" />
          <Skeleton height="2.75rem" />
          <Skeleton height="2.75rem" />
        </div>
      )}
      {isError && <ErrorState title={t('common.error')} hint={t('todos.dbDown')} retryLabel={t('common.retry')} onRetry={() => refetch()} />}
      {todos && visible.length === 0 && <p className={s.empty}>{t('todos.empty')}</p>}
      {visible.length > 0 && (
        <ul className={s.list}>
          {visible.map((todo) => (
            <TodoRow key={todo.id} todo={todo} toggle={<TodoCheckbox todo={todo} />} actions={<DeleteTodoButton todo={todo} />} />
          ))}
        </ul>
      )}
    </GlassCard>
  );
}
