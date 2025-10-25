
import { useQuery } from '@tanstack/react-query';
import { api } from '../../api/ApiConnect';
import { useFilter } from '../../hooks/useFilter'; //zustand
import { useTodos } from '../../hooks/useTodos'; //zustand
import Loading from '../shared/Loading';
import Process from '../shared/Process';
import TodoContainer from '../todoapp/TodoContainer';
import TodoItem from './TodoItem';
import { useEffect } from 'react';

const TodoList = ({ todos, filter, onToggleTodo, onDeleteTodo, darkMode }) => {
  // const filteredTodos = todos.filter(todo => {
  //   if (filter === 'active') return !todo.completed;
  //   if (filter === 'completed') return todo.completed;
  //   return true;
  // });

   const setTodos = useTodos((state) => state.setTodos);
  const todoses = useTodos((state) => state.todos);
  const filtered = useFilter((state) => state.filter);
  //const filteredTodos = todos.filter((t) => t.isComplete === (filter === 'completed'));

  const {isPending, isError, data, error,isSuccess} = useQuery({
    queryKey: ["todos"],
    queryFn: ()=> {
    //  const res = api.get("/todos");
    //  return res.data;
    return api.get("/todos");
    },
  });

  useEffect(() => {
    if (isSuccess && data?.data?.data) {
      setTodos(data.data.data);
    }
  }, [isSuccess, data, setTodos]);

  if(isPending){
    return (
      <div>
        <Loading />
        <Process />
      </div>
    )
  }
  if(isError){
    return <div>{error.message}</div>
  }
  // if(isSuccess){
  //   setTodos(data.data.data);
  // }
  
  if(filtered === "active"){
    return(
      <div className="space-y-3">
        {todoses.filter((todo)=> !todo.isComplete)
        .map((todo)=> (
          <TodoItem key={todo._id} todo={todo} darkMode={darkMode} />
        ))}
      </div>
    );
  }
  if(filtered === "completed"){
    return(
      <div className="space-y-3">
        {todoses.filter((todo)=> todo.isComplete)
        .map((todo)=> (
          <TodoItem key={todo._id} todo={todo} darkMode={darkMode} />
        ))}
      </div>
    );

  }
// useEffect(() => {
//   console.log(data.data.data);
  
// },[data])

  return (
    <div className={`rounded-3xl shadow-2xl border overflow-hidden backdrop-blur-sm ${
      darkMode 
        ? 'bg-gray-800/60 border-gray-600/50 shadow-black/25' 
        : 'bg-white/80 border-white/60 shadow-gray-900/10'
    }`}>
      {data?.data?.data?.map((todo, index) => (
        <TodoContainer 
          key={todo._id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
          darkMode={darkMode}
          index={index}
        />
      ))}
      {data?.data?.data?.length === 0 && (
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


//Root ui design