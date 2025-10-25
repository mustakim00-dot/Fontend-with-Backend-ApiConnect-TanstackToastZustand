

import { useMutation } from '@tanstack/react-query';
import { queryClient } from '../../main';
import ActionButton from './ActionButton';

const ClearButton = ({ onClick, hasCompleted, darkMode, AllActionType }) => {
  if (!hasCompleted) return null;


    const mutation = useMutation({
      mutationFn: (newTodo) => {
        return api.delete(`/todos`);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["todos"] });
      },
    });
  const AllDeleteAction = (e) => {
    if(AllActionType === "AllDelete") {
      alert("All Delete Action Triggered");
      mutation.mutate();
    }
  };

  return (
    <ActionButton
      onClick={onClick}
      variant="danger"
      className={`animate-pulse hover:animate-none ${
        darkMode 
          ? 'shadow-red-500/30 hover:shadow-red-500/50' 
          : 'shadow-red-500/20 hover:shadow-red-500/40'
      }`}
    >
      <span onClick={AllDeleteAction} className="flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
        <span className={darkMode ? 'text-white' : 'text-white'}>
          Clear All  ✨
        </span>
      </span>
    </ActionButton>
  );
};

export default ClearButton;
