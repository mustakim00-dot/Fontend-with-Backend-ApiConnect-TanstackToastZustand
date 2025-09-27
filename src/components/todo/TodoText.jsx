

import React from 'react';

const TodoText = ({ text, completed, darkMode }) => {
  return (
    <span className={`text-lg font-medium transition-all duration-300 ${
      completed 
        ? `line-through bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 animate-pulse` 
        : darkMode ? 'text-white' : 'text-gray-800'
    }`}>
      {text}
    </span>
  );
};

export default TodoText;