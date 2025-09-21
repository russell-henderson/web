'use client';

import React, { useState } from 'react';
import { matrixData } from '../../data/matrixData';
import MatrixTabs from '../../components/MatrixTabs';

// Extract unique roles from the data
const getAllRoles = () => {
  const roles = new Set<string>();
  Object.values(matrixData).forEach(category => {
    category.forEach(row => {
      Object.keys(row).forEach(key => {
        if (key !== 'skillArea') {
          roles.add(key);
        }
      });
    });
  });
  return Array.from(roles).sort();
};

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState('technical');
  const [selectedRoles, setSelectedRoles] = useState<string[]>(getAllRoles());
  const [skillFilter, setSkillFilter] = useState('all');

  const allRoles = getAllRoles();

  const handleRoleToggle = (role: string) => {
    setSelectedRoles(prev =>
      prev.includes(role)
        ? prev.filter(r => r !== role)
        : [...prev, role]
    );
  };

  const handleSelectAllRoles = () => {
    setSelectedRoles(allRoles);
  };

  const handleClearAllRoles = () => {
    setSelectedRoles([]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Architecture Skills Matrix
          </h1>
          <p className="text-gray-600">
            Compare skill requirements across different architecture roles
          </p>
        </div>

        {/* Filter Panel */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>

          {/* Skill Level Filter */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Skill Level Filter
            </label>
            <select
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Levels</option>
              <option value="High">High Only</option>
              <option value="Medium">Medium and Above</option>
            </select>
          </div>

          {/* Role Selection */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Select Roles
              </label>
              <div className="space-x-2">
                <button
                  onClick={handleSelectAllRoles}
                  className="text-xs text-blue-600 hover:text-blue-800"
                >
                  Select All
                </button>
                <button
                  onClick={handleClearAllRoles}
                  className="text-xs text-gray-600 hover:text-gray-800"
                >
                  Clear All
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {allRoles.map(role => (
                <label key={role} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedRoles.includes(role)}
                    onChange={() => handleRoleToggle(role)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{role}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Matrix Display */}
        <MatrixTabs
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          matrixData={matrixData}
          selectedRoles={selectedRoles}
          skillFilter={skillFilter}
        />
      </div>
    </div>
  );
}
