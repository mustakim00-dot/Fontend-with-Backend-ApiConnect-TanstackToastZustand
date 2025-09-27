
import React from 'react';
import StatsText from './StatsText';

const TodoStats = ({ todos, darkMode }) => {
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;

  return (
    <div className={`grid grid-cols-3 gap-8 p-6 rounded-2xl backdrop-blur-sm border ${
      darkMode 
        ? 'bg-gray-800/30 border-gray-600/30' 
        : 'bg-white/30 border-white/40'
    } shadow-lg`}>
      <StatsText label="📊 Total" value={totalTodos} darkMode={darkMode} color="purple" />
      <StatsText label="⚡ Active" value={activeTodos} darkMode={darkMode} color="blue" />
      <StatsText label="✅ Done" value={completedTodos} darkMode={darkMode} color="green" />
    </div>
  );
};

export default TodoStats;