

const StatsText = ({ label, value, darkMode, color = 'purple' }) => {
  // const todos = useTodos((state) => state.todos);
  // const completedTodos = todos.filter((todos) => todos.isCompleted === true).length;
  // const activeTodos = todos.filter((todos) => todos.isCompleted === false).length;
  //console.log(todos);
  

  const colorClasses = {
    purple: 'from-purple-400 to-pink-600',
    blue: 'from-blue-400 to-indigo-600',
    green: 'from-green-400 to-emerald-600',
    orange: 'from-orange-400 to-red-600'
  };

  return (
    <div className="text-center group cursor-pointer transform transition-all duration-300 hover:scale-110">
      <div className={`text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r ${colorClasses[color]} group-hover:animate-pulse`}>
        {value}
      </div>
      <div className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'} group-hover:text-gray-500`}>
        {label}
      </div>
    </div>
  );
};

export default StatsText;