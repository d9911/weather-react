import { useDeleteTodo, useUpdateTodo, type Todo } from '@/entities/todo';
import { useT } from '@/shared/i18n';
import { Icon } from '@/shared/ui';

import s from './TodoControls.module.scss';

export function TodoCheckbox({ todo }: { todo: Todo }) {
  const update = useUpdateTodo();
  return (
    <button
      type='button'
      role='checkbox'
      aria-checked={todo.done}
      aria-label={todo.title}
      className={s.check}
      onClick={() => update.mutate({ id: todo.id, done: !todo.done })}
    >
      {todo.done && <Icon name='check' size={16} />}
    </button>
  );
}

export function DeleteTodoButton({ todo }: { todo: Todo }) {
  const t = useT();
  const remove = useDeleteTodo();
  return (
    <button
      type='button'
      className={s.delete}
      aria-label={`${t('todos.delete')}: ${todo.title}`}
      title={t('todos.delete')}
      onClick={() => remove.mutate(todo.id)}
    >
      <Icon name='trash' size={18} />
    </button>
  );
}
