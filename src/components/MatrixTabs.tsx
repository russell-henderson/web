import React from 'react';
import { MatrixRow } from '../data/matrixData';
import SkillsMatrix from './SkillsMatrix';

interface MatrixTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  matrixData: {
    technical: MatrixRow[];
    business: MatrixRow[];
    soft: MatrixRow[];
  };
  selectedRoles: string[];
  skillFilter: string;
}

const MatrixTabs: React.FC<MatrixTabsProps> = ({
  activeCategory,
  onCategoryChange,
  matrixData,
  selectedRoles,
  skillFilter
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="flex border-b">
        <button
          className={`px-4 py-3 text-sm font-medium ${
            activeCategory === 'technical'
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
          onClick={() => onCategoryChange('technical')}
        >
          Technical Skills
        </button>
        <button
          className={`px-4 py-3 text-sm font-medium ${
            activeCategory === 'business'
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
          onClick={() => onCategoryChange('business')}
        >
          Business Skills
        </button>
        <button
          className={`px-4 py-3 text-sm font-medium ${
            activeCategory === 'soft'
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
          onClick={() => onCategoryChange('soft')}
        >
          Soft Skills
        </button>
      </div>
      
      <div className="p-4">
        <SkillsMatrix 
          data={matrixData[activeCategory as keyof typeof matrixData]} 
          selectedRoles={selectedRoles}
          skillFilter={skillFilter}
        />
      </div>
    </div>
  );
};

export default MatrixTabs;
