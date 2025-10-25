

const FilterTab = ({ isActive, onClick, label, darkMode }) => {
  return (
    <button
      onClick={onClick}
      className={`relative px-6 py-3 text-sm font-bold rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 ${
        isActive
          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50' 
          : darkMode
            ? 'text-gray-300 hover:text-white hover:bg-gray-700/50 backdrop-blur-sm'
            : 'text-gray-600 hover:text-gray-900 hover:bg-white/60 backdrop-blur-sm'
      }`}
    >
      {label}
      {isActive && (
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 blur opacity-50 animate-pulse" />
      )}
    </button>
  );
};

export default FilterTab;

//FilterTab-FilterTabs-TodoActions-TodoApp
//TodoList for output-ui