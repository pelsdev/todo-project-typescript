import axios from 'axios';
import { Todo, TodoFormData } from '@/types/todo';

const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

export const fetchTodos = async (): Promise<Todo[]> => {
  const response = await apiClient.get('/todos');
  return response.data;
};

export const addTodo = async (todo: TodoFormData & { userId: number }): Promise<Todo> => {
  const response = await apiClient.post('/todos', todo);
  return response.data;
};

export const editTodo = async (id: number, updatedFields: Partial<Todo>): Promise<Todo> => {
  const response = await apiClient.put(`/todos/${id}`, updatedFields);
  return response.data;
};

export const deleteTodo = async (id: number): Promise<void> => {
  await apiClient.delete(`/todos/${id}`);
};

export const toggleTodoCompleted = async (id: number, completed: boolean): Promise<Todo> => {
  const response = await apiClient.patch(`/todos/${id}`, { completed });
  return response.data;
};

export const getTodoById = async (id: number): Promise<Todo> => {
  const response = await apiClient.get(`/todos/${id}`);
  return response.data;
};
