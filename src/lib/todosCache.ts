import { Todo } from '@/types/todo';

const CACHE_KEY = 'todos_cache';

export const getCachedTodos = async (): Promise<Todo[] | null> => {
  if (typeof window === 'undefined') return null;
  
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      return JSON.parse(cached);
    }
  } catch (error) {
    console.error('Error reading from cache:', error);
  }
  return null;
};

export const setCachedTodos = async (todos: Todo[]): Promise<void> => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Error writing to cache:', error);
  }
};
