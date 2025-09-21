import React from 'react';
import { MatrixRow } from '../data/matrixData';

interface SkillsMatrixProps {
  data: MatrixRow[];
  selectedRoles: string[];
  skillFilter: string;
}

const SkillsMatrix: React.FC<SkillsMatrixProps> = ({ data, selectedRoles, skillFilter }) => {
  // Filter data based on skill level if needed
  const filteredData = data.filter(row => {
    if (skillFilter === 'all') return true;
    if (skillFilter === 'High') {
      return selectedRoles.some(role => row[role] === 'High');
    }
    if (skillFilter === 'Medium') {
      return selectedRoles.some(role => row[role] === 'High' || row[role] === 'Medium');
    }
    return true;
  });

  // Function to get cell background color based on skill level
  const getCellColor = (level: string) => {
    switch (level) {
      case 'High':
        return 'bg-blue-100 text-blue-800 font-medium';
      case 'Medium':
        return 'bg-green-50 text-green-700';
      case 'Low':
        return 'bg-gray-50 text-gray-600';
      default:
        return '';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider sticky left-0 bg-gray-50 z-10">
              Skill Area
            </th>
            {selectedRoles.map(role => (
              <th key={role} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {role}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {filteredData.map((row, rowIndex) => (
            <tr key={rowIndex}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 sticky left-0 bg-white z-10">
                {row.skillArea}
              </td>
              {selectedRoles.map(role => (
                <td key={`${rowIndex}-${role}`} className={`px-6 py-4 whitespace-nowrap text-sm ${getCellColor(row[role])}`}>
                  {row[role]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      
      {filteredData.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No skills match the current filter criteria.
        </div>
      )}
      
      <div className="mt-4 flex items-center justify-end space-x-4">
        <div className="flex items-center">
          <span className="inline-block w-4 h-4 bg-blue-100 border border-blue-200 mr-2"></span>
          <span className="text-sm text-gray-600">High: Essential skill</span>
        </div>
        <div className="flex items-center">
          <span className="inline-block w-4 h-4 bg-green-50 border border-green-100 mr-2"></span>
          <span className="text-sm text-gray-600">Medium: Important skill</span>
        </div>
        <div className="flex items-center">
          <span className="inline-block w-4 h-4 bg-gray-50 border border-gray-200 mr-2"></span>
          <span className="text-sm text-gray-600">Low: Helpful skill</span>
        </div>
      </div>
    </div>
  );
};

export default SkillsMatrix;
