import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { http } from '@/shared/api';
import type { Todo } from '../model';

const KEY = ['todos'];

export const useTodos = () => useQuery({ queryKey: KEY, queryFn: () => http<Todo[]>('/todos'), retry: 1 });

function useTodoMutation<V>(fn: (vars: V) => Promise<unknown>) {
  const qc = useQueryClient();
  return useMutation({ mutationFn: fn, onSettled: () => qc.invalidateQueries({ queryKey: KEY }) });
}

export const useCreateTodo = () =>
  useTodoMutation((title: string) => http<Todo>('/todos', { method: 'POST', body: JSON.stringify({ title }) }));

export const useUpdateTodo = () =>
  useTodoMutation(({ id, ...patch }: Pick<Todo, 'id'> & Partial<Pick<Todo, 'title' | 'done'>>) =>
    http<Todo>(`/todos/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  );

export const useDeleteTodo = () => useTodoMutation((id: number) => http(`/todos/${id}`, { method: 'DELETE' }));
