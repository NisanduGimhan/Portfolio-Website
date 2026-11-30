import React from "react";
import type { Metadata } from "next";
import { portfolioConfig } from "@/config/portfolio.config";
import EmploymentCard from "@/components/EmploymentCard";

export const metadata: Metadata = {
  title: "Employment",
  description: "Employment history and experience of " + portfolioConfig.profile.name,
};

export default function EmploymentPage() {
  const { employment } = portfolioConfig;

  return (
    <div className="site-container py-12 md:py-16">
      <div className="mb-12 text-left">
        <h1
          className="text-3xl md:text-4xl font-light uppercase tracking-[2px] text-[rgba(26,26,26,0.9)] mb-2"
          style={{ letterSpacing: "2px" }}
        >
          Employment
        </h1>
        <div className="w-12 h-0.5 bg-neutral-300 mt-4"></div>
      </div>

      {/* 3-Column Grid for all employment items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {employment.map((item) => (
          <EmploymentCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
