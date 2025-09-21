import React from 'react';

interface FilterPanelProps {
  roles: string[];
  selectedRoles: string[];
  onRoleToggle: (role: string) => void;
  skillFilter: string;
  onSkillFilterChange: (filter: string) => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  roles,
  selectedRoles,
  onRoleToggle,
  skillFilter,
  onSkillFilterChange
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <h2 className="text-xl font-semibold mb-4">Filter Options</h2>
      
      <div className="mb-4">
        <h3 className="font-medium mb-2">Skill Level</h3>
        <div className="flex flex-wrap gap-2">
          <button
            className={`px-3 py-1 rounded-full text-sm ${
              skillFilter === 'all' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
            onClick={() => onSkillFilterChange('all')}
          >
            All Levels
          </button>
          <button
            className={`px-3 py-1 rounded-full text-sm ${
              skillFilter === 'High' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
            onClick={() => onSkillFilterChange('High')}
          >
            High Only
          </button>
          <button
            className={`px-3 py-1 rounded-full text-sm ${
              skillFilter === 'Medium' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
            onClick={() => onSkillFilterChange('Medium')}
          >
            Medium & High
          </button>
        </div>
      </div>
      
      <div>
        <h3 className="font-medium mb-2">Architecture Roles</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {roles.map(role => (
            <div key={role} className="flex items-center">
              <input
                type="checkbox"
                id={`role-${role}`}
                checked={selectedRoles.includes(role)}
                onChange={() => onRoleToggle(role)}
                className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor={`role-${role}`} className="text-sm">
                {role}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
