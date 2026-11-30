"use client";

import React, { useState } from "react";
import { portfolioConfig } from "@/config/portfolio.config";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsPage() {
  const { projects } = portfolioConfig;
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // Featured projects for the top row
  const featuredProjects = projects.filter((p) => p.featured);

  // Extract unique categories
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))];

  // Filtered projects for the "All Projects" list
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="site-container py-12 md:py-16">
      {/* Page Header */}
      <div className="mb-12 text-left">
        <h1
          className="text-3xl md:text-4xl font-light uppercase tracking-[2px] text-[rgba(26,26,26,0.9)] mb-2"
          style={{ letterSpacing: "2px" }}
        >
          Projects
        </h1>
        <div className="w-12 h-0.5 bg-neutral-300 mt-4"></div>
      </div>

      {/* Featured Projects Highlight (Grid) */}
      <div className="mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {featuredProjects.map((item) => (
            <ProjectCard key={`featured-${item.id}`} item={item} layout="grid" />
          ))}
        </div>
      </div>

      {/* All Projects Section Header & Filters */}
      <section className="pt-8 border-t border-[rgba(26,26,26,0.1)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <h2
            className="text-xl md:text-2xl font-light uppercase tracking-[2px] text-[rgba(26,26,26,0.9)]"
            style={{ letterSpacing: "2px" }}
          >
            All Projects
          </h2>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as string)}
                className={`px-3 py-1.5 uppercase tracking-wider transition-colors rounded-none ${
                  activeCategory === cat
                    ? "bg-[#272727] text-white font-medium"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* List Layout with 35% / 65% ratio matching Leland Jansen's site */}
        <div className="divide-y divide-[rgba(26,26,26,0.08)]">
          {filteredProjects.map((item) => (
            <ProjectCard key={item.id} item={item} layout="list" />
          ))}
        </div>
      </section>
    </div>
  );
}
