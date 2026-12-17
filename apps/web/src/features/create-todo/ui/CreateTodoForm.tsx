import { useState, type FormEvent } from 'react';

import { useCreateTodo } from '@/entities/todo';
import { useT } from '@/shared/i18n';
import { Button } from '@/shared/ui';

import s from './CreateTodoForm.module.scss';

/** Same limit as the database CHECK constraint. */
const TITLE_MAX_LENGTH = 200;

export function CreateTodoForm() {
  const t = useT();
  const [title, setTitle] = useState('');
  const create = useCreateTodo();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    // Clear at once so the next todo can be typed while this one saves; give the text back on failure.
    setTitle('');
    create.mutate(value, { onError: () => setTitle((current) => current || value) });
  };

  return (
    <form className={s.form} onSubmit={submit}>
      <input
        className={s.input}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder={t('todos.placeholder')}
        aria-label={t('todos.placeholder')}
        maxLength={TITLE_MAX_LENGTH}
      />
      <Button type='submit' variant='primary' icon='plus' disabled={!title.trim()}>
        {t('todos.add')}
      </Button>
    </form>
  );
}
