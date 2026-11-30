import React from "react";
import Image from "next/image";
import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio.config";
import EmploymentCard from "@/components/EmploymentCard";
import ProjectCard from "@/components/ProjectCard";

export default function HomePage() {
  const { profile, employment, projects } = portfolioConfig;

  // Filter featured items
  const featuredEmployment = employment.filter((e) => e.featured).slice(0, 4);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="site-container py-12 md:py-16">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
        {/* Profile Avatar (Circle) */}
        {profile.homeAvatar && (
          <div className="relative w-32 h-32 md:w-36 md:h-36 mx-auto mb-8 rounded-full overflow-hidden shadow-sm border border-neutral-200">
            <Image
              src={profile.homeAvatar}
              alt={profile.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 144px, 144px"
            />
          </div>
        )}

        {/* Headline */}
        <h1 className="text-3xl md:text-5xl font-light text-[rgba(26,26,26,0.9)] tracking-tight leading-tight mb-8">
          {profile.tagline}
        </h1>

        {/* Resume Button */}
        <div>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#272727] text-white uppercase text-xs tracking-[1px] font-semibold px-8 py-3.5 hover:bg-black transition-colors"
            style={{ letterSpacing: "1px" }}
          >
            Resume
          </a>
        </div>
      </section>

      {/* Employment Section */}
      <section className="mb-20 md:mb-28">
        <div className="mb-10 text-center md:text-left">
          <h2
            className="text-2xl md:text-3xl font-light uppercase tracking-[2px] text-[rgba(26,26,26,0.9)]"
            style={{ letterSpacing: "2px" }}
          >
            Employment
          </h2>
        </div>

        {/* 3-Column / Responsive Grid matching Squarespace Autogrid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mb-12">
          {featuredEmployment.map((item) => (
            <EmploymentCard key={item.id} item={item} />
          ))}
        </div>

        {/* All Employment Button */}
        <div className="text-center mt-6">
          <Link
            href="/employment"
            className="inline-block bg-[#272727] text-white uppercase text-xs tracking-[1px] font-semibold px-8 py-3.5 hover:bg-black transition-colors"
            style={{ letterSpacing: "1px" }}
          >
            All Employment
          </Link>
        </div>
      </section>

      {/* Projects Section */}
      <section className="mb-12">
        <div className="mb-10 text-center md:text-left">
          <h2
            className="text-2xl md:text-3xl font-light uppercase tracking-[2px] text-[rgba(26,26,26,0.9)]"
            style={{ letterSpacing: "2px" }}
          >
            Projects
          </h2>
        </div>

        {/* 3-Column Grid of Featured Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mb-12">
          {featuredProjects.map((item) => (
            <ProjectCard key={item.id} item={item} layout="grid" />
          ))}
        </div>

        {/* All Projects Button */}
        <div className="text-center mt-6">
          <Link
            href="/projects"
            className="inline-block bg-[#272727] text-white uppercase text-xs tracking-[1px] font-semibold px-8 py-3.5 hover:bg-black transition-colors"
            style={{ letterSpacing: "1px" }}
          >
            All Projects
          </Link>
        </div>
      </section>
    </div>
  );
}
