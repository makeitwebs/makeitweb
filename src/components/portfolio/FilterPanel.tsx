"use client";
import React from "react";
import { Filters } from "../../app/portfolio/page"; // Import the Filters type

// Define the props for FilterPanel
interface FilterPanelProps {
  filters: Filters;
  onFilterChange: (
    category: keyof Filters,
    value: string,
    checked: boolean
  ) => void;
  onApplyFilters: () => void;
}

// Define the filter options structure
const filterOptions = {
  industry: ["Healthcare", "Finance", "E-commerce", "Technology", "Marketing"],
  technologyStack: ["React.js", "Node.js", "Python/Django", "AWS", "MongoDB"],
  projectSize: [
    "Small (1-3 months)",
    "Medium (3-6 months)",
    "Large (6+ months)",
  ],
};

export default function FilterPanel({
  filters,
  onFilterChange,
  onApplyFilters,
}: FilterPanelProps) {
  const renderFilterGroup = (
    title: string,
    category: keyof Filters,
    options: string[]
  ) => (
    <div className="mb-6">
      <h6 className="uppercase text-sm font-semibold text-sky-400 mb-3 tracking-wider">
        {title}
      </h6>
      <div className="space-y-3">
        {options.map((option) => (
          <label
            key={option}
            className="flex items-center gap-3 cursor-pointer text-slate-200"
          >
            <input
              type="checkbox"
              className="h-4 w-4 appearance-none rounded border border-slate-600 bg-slate-700 checked:bg-sky-500 checked:border-sky-500"
              checked={filters[category].includes(option)}
              onChange={(e) =>
                onFilterChange(category, option, e.target.checked)
              }
            />
            <span className="text-sm">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <aside className=" glassmorphism p-6 lg:p-4 rounded-2xl shadow-xl h-full sticky top-4">
      <h5 className="text-xl font-bold mb-6 text-white">Filter Projects</h5>

      {renderFilterGroup("Industry", "industry", filterOptions.industry)}

      {renderFilterGroup(
        "Technology Stack",
        "technologyStack",
        filterOptions.technologyStack
      )}

      {renderFilterGroup(
        "Project Size",
        "projectSize",
        filterOptions.projectSize
      )}

      <button
        onClick={onApplyFilters}
        className="flex max-w-4xl mx-auto cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-[#256af4] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#256af4]/90 transition-colors shadow-lg shadow-[#256af4]/30"
      >
        Apply Filters
      </button>
    </aside>
  );
}
