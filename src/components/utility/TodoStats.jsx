
import { useTodos } from '../../hooks/useTodos';
import StatsText from './StatsText';

// todos,
const TodoStats = ({  darkMode }) => {
   const todos = useTodos((state) => state.todos); //Zustand useTodos hook use
  const totalTodos  = todos.length;
  const completedTodos = todos.filter((todos) => todos.isComplete).length;
  const activeTodos = totalTodos - completedTodos;
  //console.log(todos);
  

  //const totalTodos  = todos.filter((todos) => todos.isComplete === true).length;

  // const totalTodos = todos.length;
  // const completedTodos = todos.filter(todo => todo.completed).length;
  // const activeTodos = totalTodos - completedTodos;

  return (
    <div className={`grid grid-cols-3 gap-8 p-6 rounded-2xl backdrop-blur-sm border ${
      darkMode 
        ? 'bg-gray-800/30 border-gray-600/30' 
        : 'bg-white/30 border-white/40'
    } shadow-lg`}>
      <StatsText label="📊 All" value={totalTodos} darkMode={darkMode} color="purple" />
      <StatsText label="⚡ Active" value={activeTodos} darkMode={darkMode} color="blue" />
      <StatsText label="✅ InActive" value={completedTodos} darkMode={darkMode} color="green" />
    </div>
  );
};

export default TodoStats;