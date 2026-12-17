import type { ReactNode } from 'react';
import type { Todo } from '../model';
import s from './TodoRow.module.css';

/** Pure row; interactive parts come from features through the slots. */
export function TodoRow({ todo, toggle, actions }: { todo: Todo; toggle: ReactNode; actions: ReactNode }) {
  return (
    <li className={s.row} data-done={todo.done}>
      {toggle}
      <span className={s.title}>{todo.title}</span>
      {actions}
    </li>
  );
}
