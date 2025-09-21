"use client";

import { useState } from "react";

type FilterProps = {
  title: string;
  options: string[];
  selectedOptions: string[];
  onChange: (options: string[]) => void;
};

export default function Filter({ title, options, selectedOptions, onChange }: FilterProps) {
  const toggleOption = (option: string) => {
    if (selectedOptions.includes(option)) {
      onChange(selectedOptions.filter(item => item !== option));
    } else {
      onChange([...selectedOptions, option]);
    }
  };

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <div className="flex flex-wrap">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => toggleOption(option)}
            className={`filter-badge ${
              selectedOptions.includes(option) ? "filter-badge-active" : ""
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
