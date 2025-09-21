import React from 'react';

interface HeaderProps {}

const Header: React.FC<HeaderProps> = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md">
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-2">Technology Architecture Skills Matrix</h1>
        <p className="text-lg opacity-90">
          Compare skills and competencies across different architecture roles
        </p>
      </div>
    </header>
  );
};

export default Header;
