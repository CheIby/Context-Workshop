import React from 'react';
import { List, Clock, CheckCircle } from 'lucide-react';

const FilterTabs = ({ 
  currentFilter = 'all', 
  onFilterChange, 
  stats = { total: 0, active: 0, completed: 0 } 
}) => {
  const tabs = [
    {
      key: 'all',
      label: 'All',
      icon: List,
      count: stats.total,
      color: 'blue'
    },
    {
      key: 'active',
      label: 'Active',
      icon: Clock,
      count: stats.active,
      color: 'orange'
    },
    {
      key: 'completed',
      label: 'Completed',
      icon: CheckCircle,
      count: stats.completed,
      color: 'green'
    }
  ];

  const handleTabClick = (filterKey) => {
    if (onFilterChange && filterKey !== currentFilter) {
      onFilterChange(filterKey);
    }
  };

  const handleKeyDown = (e, filterKey) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleTabClick(filterKey);
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-2xl p-2 border border-white/30">
      <nav className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-1" role="tablist">
        {tabs.map((tab) => {
          const TabIcon = tab.icon;
          const isActive = currentFilter === tab.key;
          
          return (
            <button
              key={tab.key}
              role="tab"
              aria-selected={isActive}
              aria-controls={`${tab.key}-panel`}
              onClick={() => handleTabClick(tab.key)}
              onKeyDown={(e) => handleKeyDown(e, tab.key)}
              className={`
                flex-1 flex items-center justify-center sm:justify-start space-x-2 px-3 sm:px-4 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-200
                ${isActive 
                  ? `bg-gradient-to-r from-${tab.color}-500 to-${tab.color}-600 text-white shadow-lg transform scale-105` 
                  : `text-gray-600 hover:text-gray-800 hover:bg-gray-100`
                }
                focus:outline-none focus:ring-2 focus:ring-${tab.color}-500 focus:ring-offset-2
              `}
              tabIndex={isActive ? 0 : -1}
            >
              <TabIcon className={`w-4 h-4 ${isActive ? 'text-white' : `text-${tab.color}-500`}`} />
              <span className="text-sm sm:text-base">{tab.label}</span>
              
              {/* Badge */}
              <span className={`
                px-2 py-1 rounded-full text-xs font-bold min-w-[20px] text-center
                ${isActive 
                  ? 'bg-white/20 text-white' 
                  : `bg-${tab.color}-100 text-${tab.color}-700`
                }
              `}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </nav>
      
      {/* Progress indicator */}
      <div className="mt-3 sm:mt-4 px-2 sm:px-4">
        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
          <span>Progress</span>
          <span className="font-semibold">
            {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-300"
            style={{ 
              width: stats.total > 0 ? `${(stats.completed / stats.total) * 100}%` : '0%' 
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default FilterTabs;
