import React from 'react';
import TodoItem from './TodoItem';
import { Todo } from '@/types/todo';

interface TodoListProps {
  todos: Todo[];
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
  onToggleCompleted: (todo: Todo) => void;
}

const TodoList: React.FC<TodoListProps> = ({ 
  todos, 
  onEdit, 
  onDelete, 
  onToggleCompleted 
}) => {
  return (
    <div className="space-y-4">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleCompleted={onToggleCompleted}
        />
      ))}
    </div>
  );
};

export default React.memo(TodoList);
