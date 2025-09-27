
import React from 'react';
import TodoContainer from '../todoapp/TodoContainer';

const TodoList = ({ todos, filter, onToggleTodo, onDeleteTodo, darkMode }) => {
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className={`rounded-3xl shadow-2xl border overflow-hidden backdrop-blur-sm ${
      darkMode 
        ? 'bg-gray-800/60 border-gray-600/50 shadow-black/25' 
        : 'bg-white/80 border-white/60 shadow-gray-900/10'
    }`}>
      {filteredTodos.map((todo, index) => (
        <TodoContainer 
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
          darkMode={darkMode}
          index={index}
        />
      ))}
      {filteredTodos.length === 0 && (
        <div className="p-12 text-center">
          <div className="text-6xl mb-4 animate-bounce">🎯</div>
          <p className={`text-xl font-medium ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            No todos found! ✨
          </p>
        </div>
      )}
    </div>
  );
};

export default TodoList;