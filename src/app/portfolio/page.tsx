"use client";
import React, { useState, useEffect, useMemo } from "react";
import { fetchProjects, projects as allProjects } from "../../lib/data/project";
import ProjectCard from "../../components/portfolio/ProjectCard";
import FilterPanel from "../../components/portfolio/FilterPanel";
import { IProject } from "../../types";

export interface Filters {
  industry: string[];
  technologyStack: string[];
  projectSize: string[];
}

const initialFilters: Filters = {
  industry: [],
  technologyStack: [],
  projectSize: [],
};

export default function PortfolioPage() {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getProjects() {
      const fetchedProjects = await fetchProjects();
      setProjects(fetchedProjects);
      setIsLoading(false);
    }
    getProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    if (isLoading) return [];


    let filtered = allProjects;

    const activeFilters = {
      industry: filters.industry.filter((f) => f),
      technologyStack: filters.technologyStack.filter((f) => f),
      projectSize: filters.projectSize.filter((f) => f),
    };

    const isFilterActive = Object.values(activeFilters).some(
      (arr) => arr.length > 0
    );

    if (!isFilterActive) {
      return filtered; 
    }

    return filtered.filter((project) => {
      const industryMatch =
        activeFilters.industry.length === 0 ||
          activeFilters.industry.some((f) => (project.tags || []).includes(f));

      const techStackMatch =
        activeFilters.technologyStack.length === 0 ||
        activeFilters.technologyStack.some((f) => (project.tags || []).includes(f));

      const sizeMatch =
        activeFilters.projectSize.length === 0 ||
        activeFilters.projectSize.some((f) => (project.tags || []).includes(f));

      return industryMatch && techStackMatch && sizeMatch;
    });
  }, [filters, isLoading]); 

  const handleFilterChange = (
    category: keyof Filters,
    value: string,
    checked: boolean
  ) => {
    setFilters((prevFilters) => {
      const currentValues = prevFilters[category];
      if (checked) {
        return {
          ...prevFilters,
          [category]: [...currentValues, value],
        };
      } else {
        return {
          ...prevFilters,
          [category]: currentValues.filter((v) => v !== value),
        };
      }
    });
  };

  const handleApplyFilters = () => {
    console.log("Applying filters:", filters);
  };

  return (
    <section className="container mx-auto px-6 py-12 text-white">
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/4">
          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            onApplyFilters={handleApplyFilters}
          />
        </div>

        {/* Project Cards - Displays the filtered list */}
        <div className="lg:w-3/4">
        <h2 className="text-4xl font-extrabold mb-2">
        Project Insights Dashboard
      </h2>
      <p className="text-lg text-slate-400 mb-10 max-w-3xl">
        A comprehensive overview of our projects, detailing outcomes and
        technical achievements for informed decision-making.
      </p>

          {isLoading ? (
            <p className="text-slate-400">Loading projects...</p>
          ) : (
            <div className="grid  gap-6">
              {filteredProjects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
              {filteredProjects.length === 0 && (
                <p className="col-span-full text-slate-400">
                  No projects match the selected filters.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
