import { useMutation } from "@tanstack/react-query";
import { api } from "../../api/ApiConnect";
import { useState } from "react";
import { queryClient } from "../../main";


const TodoCheckbox = ({ completed, onClick,id }) => {
  //console.log(completed);
  const [checked, setChecked] = useState(completed);
  
  const mutation = useMutation({
    mutationFn: ()=> {
      return api.patch(`/todos/toggle/status/${id}`,{completed: checked});
    },
    onSuccess: () => {
         // Invalidate and refetch
         queryClient.invalidateQueries({ queryKey: ["todos"] });
       },
  });
  const handleCompleted = () => {
    setChecked(!checked);
    mutation.mutate()
    console.log(mutation.data);
    
  }
  //console.log(completed);
  
  return (
    <button
      onClick={onClick}
      className={`relative w-7 h-7 rounded-full border-3 flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 ${
        checked 
          ? 'bg-gradient-to-r from-green-400 to-emerald-500 border-green-400 shadow-lg shadow-green-500/50' 
          : 'border-gray-300 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/25 bg-white/50 backdrop-blur-sm'
      }`}
      onClick={handleCompleted}
    >
      {checked && (
        <div className="relative">
          <svg className="w-4 h-4 text-white animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
          <div className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20" />
        </div>
      )}
    </button>
  );
};

export default TodoCheckbox;