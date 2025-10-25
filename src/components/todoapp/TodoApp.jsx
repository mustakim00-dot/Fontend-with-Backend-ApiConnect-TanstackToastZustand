
import { useEffect, useState } from 'react';
import { useFilter } from '../../hooks/useFilter';
import AddTodoInput from '../input/AddTodoInput';
import TodoActions from '../todo/TodoActions';
import TodoList from '../todo/TodoList';
import Header from '../utility/Header';
import TodoStats from '../utility/TodoStats';


const TodoApp = ({ onAddTodo}) => {
  const [inputValue, setInputValue] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React Hooks', completed: true },
    { id: 2, text: 'Build Amazing UI Components', completed: false },
    { id: 3, text: 'Deploy to Production', completed: false },
    { id: 4, text: 'Celebrate Success! 🎉', completed: false }
  ]);
  //const [filter, setFilter] = useState('all');
  const {filter, setFilter} = useFilter((state) => state);

  // Load theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('todoAppTheme');
    if (savedTheme) {
      setDarkMode(savedTheme === 'dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDarkMode(prefersDark);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todoAppTheme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

   const handleSubmit = () => {
     if (inputValue.trim()) {
       onAddTodo(inputValue.trim());
       setInputValue("");
     }
   };

  return (
    <>
      {/* Add CSS animations */}
      {/* jsx */}
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      <div
        className={`min-h-screen transition-all duration-1000 relative overflow-hidden ${
          darkMode
            ? "bg-gradient-to-br from-gray-900 via-purple-900/20 to-black"
            : "bg-gradient-to-br from-pink-100 via-purple-50 to-indigo-100"
        }`}
      >
        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full opacity-20 animate-pulse ${
                darkMode ? "bg-purple-400" : "bg-pink-400"
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 100 + 50}px`,
                height: `${Math.random() * 100 + 50}px`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${Math.random() * 3 + 2}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
          <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

          <div className="space-y-8">
            {/* Input Section */}
            <div className="animate-float">
              <AddTodoInput onAddTodo={addTodo} darkMode={darkMode} />
            </div>
            {/* Add Button */}
            {/* <div>
                <AddButton />
              </div> */}

            {/* onClick={handleSubmit} disabled={!inputValue.trim()} */}
            {/* Main Content Card */}
            <div
              className={`rounded-3xl shadow-2xl backdrop-blur-sm border transition-all duration-500 ${
                darkMode
                  ? "bg-gray-800/40 border-gray-700/50 shadow-black/25"
                  : "bg-white/70 border-white/60 shadow-purple-900/10"
              }`}
              style={{ animationDelay: "0.4s" }}
            >
              <div className="p-8 space-y-8">
                <TodoActions
                  filter={filter}
                  setFilter={setFilter}
                  onClearCompleted={clearCompleted}
                  hasCompleted={todos.some((todo) => todo.completed)}
                  darkMode={darkMode}
                  id={todos._id}
                />

                <div
                  className={`border-t pt-6 ${
                    darkMode ? "border-gray-700/50" : "border-gray-200/50"
                  }`}
                >
                  <TodoList
                    todos={todos}
                    filter={filter}
                    onToggleTodo={toggleTodo}
                    onDeleteTodo={deleteTodo}
                    darkMode={darkMode}
                  />
                </div>
              </div>
            </div>
            {/* Stats Section */}
            <div className="animate-slideIn" style={{ animationDelay: "0.2s" }}>
              <TodoStats todos={todos} darkMode={darkMode} />
            </div>
            {/* Empty state with animation */}
            {todos.length === 0 && (
              <div
                className={`text-center py-16 rounded-3xl backdrop-blur-sm ${
                  darkMode ? "bg-gray-800/30" : "bg-white/50"
                }`}
              >
                <div className="text-8xl mb-6 animate-bounce">🎨</div>
                <h3
                  className={`text-2xl font-bold mb-2 ${
                    darkMode ? "text-gray-200" : "text-gray-700"
                  }`}
                >
                  Your canvas awaits! ✨
                </h3>
                <p
                  className={`text-lg ${
                    darkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Add your first masterpiece above 🎭
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <footer className="mt-16 text-center">
            <div
              className={`inline-block px-6 py-3 rounded-2xl backdrop-blur-sm ${
                darkMode ? "bg-gray-800/30" : "bg-white/30"
              } border border-white/20 shadow-lg`}
            >
              <p
                className={`text-sm font-medium bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600`}
              >
                ✨ Built with React & Tailwind Magic ✨
              </p>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

export default TodoApp;