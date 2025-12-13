"use client";
import React, { useState, useMemo } from "react";
import { IoSearch } from "react-icons/io5";
import {
  FaLaptopCode,
  FaChartLine,
  FaUsers,
  FaPalette,
  FaBullhorn,
} from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import Link from "next/link";

interface Job {
  id: number;
  title: string;
  department: "Marketing" | "Design" | "Sales";
  type: string;
  locations: string[];
  levels: string[];
  description: string;
}

interface JobCardProps extends Job {}

interface ValueCard {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
}

const JobCard: React.FC<JobCardProps> = ({
  title,
  department,
  type,
  locations,
  levels,
  description,
}) => {
  return (
    <div className="group relative p-8 glassmorphism rounded-2xl transition-all duration-500 hover:border-[#256af4]/70 hover:shadow-2xl hover:shadow-[#256af4]/20 hover:-translate-y-2 cursor-pointer overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#256af4]/0 to-[#256af4]/0 group-hover:from-[#256af4]/5 group-hover:to-[#256af4]/10 transition-all duration-500 rounded-2xl"></div>

      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-bold text-white group-hover:text-[#256af4] transition-colors duration-300">
              {title}
            </h3>
            <p className="text-white/60 text-sm font-medium">
              {department} • {type}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {locations.map((loc, index) => (
            <span
              key={`loc-${index}`}
              className="px-3 py-1 text-xs font-semibold rounded-full bg-white/10 text-white/80"
            >
              {loc}
            </span>
          ))}
          {levels.map((level, index) => (
            <span
              key={`level-${index}`}
              className="px-3 py-1 text-xs font-semibold rounded-full border border-[#256af4]/50 text-[#256af4]"
            >
              {level}
            </span>
          ))}
        </div>

        <p className="text-white/70 text-sm leading-relaxed mt-2">
          {description}
        </p>
      </div>
    </div>
  );
};

export default function CareerPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");

  // 1. Defined Jobs
  const allJobOpenings: Job[] = [
    {
      id: 1,
      title: "Digital Marketing Specialist",
      department: "Marketing",
      type: "intern",
      locations: ["Remote"],
      levels: ["Entry Level"],
      description:
        "Own and execute multi-channel marketing strategies to increase brand visibility and generate leads across all digital platforms.",
    },
    {
      id: 2,
      title: "Senior Graphic Designer",
      department: "Design",
      type: "intern",
      locations: ["Remote"],
      levels: ["Entry Level"],
      description:
        "Design compelling visual content for promotional campaigns, social media, and client websites while maintaining brand consistency.",
    },
    {
      id: 3,
      title: "Sales Development Representative (SDR)",
      department: "Sales",
      type: "intern",
      locations: ["Remote"],
      levels: ["Entry Level"],
      description:
        "Identify and qualify new business opportunities, initiating contact with potential clients and nurturing early-stage relationships.",
    },
  ];

  const filteredJobOpenings = useMemo(() => {
    return allJobOpenings.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDepartment =
        selectedDepartment === "" || job.department === selectedDepartment;

      const matchesLocation =
        selectedLocation === "" ||
        job.locations
          .map((l) => l.toLowerCase())
          .includes(selectedLocation.toLowerCase());

      return matchesSearch && matchesDepartment && matchesLocation;
    });
  }, [allJobOpenings, searchTerm, selectedDepartment, selectedLocation]);

  const valueCards: ValueCard[] = [
    {
      icon: FaBullhorn,
      title: "Autonomy & Impact",
      description:
        "We give you the freedom to own your projects and directly influence our growth and client success.",
    },
    {
      icon: FaPalette,
      title: "Creative Environment",
      description:
        "Work in a supportive culture that values innovation, experimentation, and design excellence.",
    },
    {
      icon: FaUsers,
      title: "Collaborative Team",
      description:
        "Join a tight-knit group of professionals committed to supporting each other and celebrating collective wins.",
    },
  ];

  return (
    <section className="min-h-screen pt-10">
      <div className="relative pt-24 pb-32 text-center px-6">
        <div className="relative z-10 flex flex-col gap-5 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight">
            Shape the Future With Us
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            We're looking for visionaries, creators, and problem solvers to
            build the next generation of technology.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl -mt-20 relative z-20">
        {/* Search and Filter Section (Now functional with state) */}
        <div className="glassmorphism p-6 rounded-2xl shadow-xl border border-white/10 mb-20">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <div className="relative flex-grow">
              <IoSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                placeholder="Search for job titles or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full py-4 pl-12 pr-4 bg-white/5 rounded-xl text-white/80 placeholder:text-white/40 border border-white/10 focus:outline-none focus:border-[#256af4] transition-colors duration-300"
              />
            </div>

            {/* Department Filter */}
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="py-4 px-6 bg-white/5 rounded-xl text-white/80 border border-white/10 focus:outline-none focus:border-[#256af4] appearance-none transition-colors duration-300 cursor-pointer"
            >
              <option value="">All Departments</option>
              <option value="Marketing">Marketing</option>
              <option value="Design">Design</option>
              <option value="Sales">Sales</option>
            </select>

            {/* Location Filter */}
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="py-4 px-6 bg-white/5 rounded-xl text-white/80 border border-white/10 focus:outline-none focus:border-[#256af4] appearance-none transition-colors duration-300 cursor-pointer"
            >
              <option value="">All Locations</option>
              <option value="Remote">Remote</option>
              <option value="San Francisco">San Francisco</option>
              <option value="New York">New York</option>
            </select>
          </div>
        </div>

        {/* Current Openings Section */}
        <div className="mb-20">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-white tracking-tighter">
              Current Openings
            </h2>
            <p className="text-white/50 text-sm">
              Showing {filteredJobOpenings.length} positions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredJobOpenings.length > 0 ? (
              filteredJobOpenings.map((job) => (
                <JobCard key={job.id} {...job} />
              ))
            ) : (
              <div className="col-span-full text-center py-10">
                <p className="text-xl text-white/60">
                  No job openings found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Why Join Our Team? Section */}
        <div className="py-16">
          <div className="flex flex-col gap-3 mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
              Why Join Our Team?
            </h2>
            <p className="text-white/50 text-base md:text-lg max-w-2xl mx-auto">
              The perks and principles that make us a great place to build your
              career.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {valueCards.map((card, index) => (
              <div
                key={index}
                className="p-8 glassmorphism rounded-2xl text-center transition-all duration-300 hover:border-[#256af4]/70 hover:shadow-2xl hover:shadow-[#256af4]/20"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-[#256af4]/10">
                    <card.icon className="w-8 h-8 text-[#256af4]" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{card.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
