

import FilterTab from './FilterTab';

const FilterTabs = ({ filter, setFilter, darkMode }) => {

 // const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { key: 'all', label: '🌟 All', color: 'purple' },
    { key: 'active', label: '⚡ Active', color: 'blue' },
    { key: 'completed', label: '✅ InActive', color: 'green' }
  ];
  // const handleActive = (filterType) => {
  //   setActiveFilter(filterType);
  // }

  return (
    <div className={`flex space-x-2 rounded-2xl p-2 backdrop-blur-sm ${
      darkMode ? 'bg-gray-700/30' : 'bg-white/30'
    } border border-white/20 shadow-lg`}>
      {filters.map(({ key, label }) => (
        <FilterTab
          key={key}
          isActive={filter === key}
          onClick={() => setFilter(key)}
          //onClick={()=> handleActive(filterType)}
          label={label}
          darkMode={darkMode}
        />
      ))}
    </div>
  );
};

export default FilterTabs;