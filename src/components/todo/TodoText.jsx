

import React from 'react';

const TodoText = ({ todo, darkMode }) => {
  return (
    <div className={`text-lg font-medium transition-all duration-300 ${
      todo.isComplete 
        ? `line-through bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 animate-pulse` 
        : darkMode ? 'text-white' : 'text-gray-800'
    }`}>
      <h2>{todo.title}</h2>
      <p>{todo.description}</p>
    </div>
  );
};

export default TodoText;