
import TodoItem from '../todo/TodoItem';

const TodoContainer = ({ todo, onToggleTodo, onDeleteTodo, darkMode, index }) => {
  //console.log(todo);
  
  return (
    <div 
      className={`border-b last:border-b-0 ${
        darkMode ? 'border-gray-600/30' : 'border-gray-200/50'
      }`}
      style={{
        animation: `slideIn 0.5s ease-out ${index * 0.1}s both`
      }}
    >
      <TodoItem 
        id= {todo._id}
        todo={todo} 
        onToggleTodo={onToggleTodo}
        onDeleteTodo={onDeleteTodo}
        darkMode={darkMode}
      />
    </div>
  );
};

export default TodoContainer;