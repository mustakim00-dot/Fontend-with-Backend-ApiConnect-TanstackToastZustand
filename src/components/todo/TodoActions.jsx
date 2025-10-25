
import React from 'react';
import FilterTabs from '../filter/FilterTabs';
import ClearButton from '../utility/ClearButton';

const TodoActions = ({ filter, setFilter, onClearCompleted, hasCompleted, darkMode }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
      <FilterTabs filter={filter} setFilter={setFilter} darkMode={darkMode} />
      <ClearButton 
        onClick={onClearCompleted} 
        hasCompleted={hasCompleted}
        darkMode={darkMode}
        AllActionType="AllDelete"
      />
    </div>
  );
};

export default TodoActions;