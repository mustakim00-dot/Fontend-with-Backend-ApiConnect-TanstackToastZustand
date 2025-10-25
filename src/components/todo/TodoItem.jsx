        
import { PencilLine, Trash2 } from 'lucide-react';
import { useState } from 'react';
import EditTodoInput from '../input/EditTodoInput';
import ModalContent from '../modals/ModalContent';
import ModalHeader from '../modals/ModalHeader';
import Modals from '../modals/Modals';
import TodoCheckbox from '../todo/TodoCheckbox';
import TodoText from '../todo/TodoText';
import ActionButton from '../utility/ActionButton';

const TodoItem = ({ todo, onToggleTodo, onDeleteTodo, darkMode,id }) => {
  const [isHovered, setIsHovered] = useState(false);
  //console.log(todo);
  

  return (
    <div
      className={`group flex items-center justify-between p-6 transition-all duration-300 transform hover:scale-[1.02] ${
        darkMode
          ? "hover:bg-gradient-to-r hover:from-gray-700/50 hover:to-gray-600/50"
          : "hover:bg-gradient-to-r hover:from-purple-50/80 hover:to-pink-50/80"
      } rounded-2xl hover:shadow-xl ${todo.isComplete ? "opacity-70" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center space-x-4">
        <TodoCheckbox
          completed={todo.isComplete}
          id={todo._id}
          onClick={() => onToggleTodo(todo.id)}
        />
        <TodoText todo={todo} darkMode={darkMode} />
      </div>

      <div
        className={`flex space-x-2 transition-all duration-300 ${
          isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
        }`}
      >
        <ActionButton
          variant="danger"
          onClick={() => onDeleteTodo(todo.id)}
          className="group-hover:shadow-lg"
          actionType={"edit"}
          id={id}
        >
          <PencilLine />

          {/* <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg> */}
        </ActionButton>

        <ActionButton
          variant="danger"
          onClick={() => onDeleteTodo(todo.id)}
          className="group-hover:shadow-lg"
          actionType={"delete"}
          id={id}
        >
          <Trash2 />

          {/* <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg> */}
        </ActionButton>

        <Modals>
          <ModalHeader>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Edit Todo input
            </h3>
          </ModalHeader>
          <ModalContent>
            <EditTodoInput todo={todo} darkMode={darkMode}/>
          </ModalContent>
        </Modals>

      </div>

      {isHovered && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 pointer-events-none animate-pulse" />
      )}
    </div>
  );
};

export default TodoItem;

//todoItem-actionButton
//clearButton-actionButton
//todoItem-todoContainer-todoList-todoApp


{/* <Modal isOpen={formModal.isOpen} onClose={formModal.close} size="lg">
  <ModalHeader> User Information </ModalHeader>
  <ModalBody>
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full Name
        </label>
        <input 
        type="text"
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus-border-transparent"
        placeholder="Enter your full name"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
        <input
        type="email"
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus-border-transparent"
        placeholder="Enter your email address"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
        <textarea 
        rows={4}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus-border-transparent"
        placeholder="Enter your message......"
        />
      </div>

    </form>
  </ModalBody>
  <ModalFooter>
    <button
    onClick={formModal.close}
    className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
    >
    Cancel
    </button>
    <button 
    onClick={handleSubmit}
    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
    >Submit</button>
  </ModalFooter>
</Modal> */}