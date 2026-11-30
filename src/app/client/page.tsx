"use client";

import React, { useState } from "react";
import { Lock, ArrowRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";

export default function ClientPortalPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(true);
  };

  return (
    <div className="site-container py-16 md:py-24">
      <div className="max-w-md mx-auto text-center border border-neutral-200 p-8 md:p-10 bg-neutral-50/50">
        <div className="w-12 h-12 bg-[#212121] text-white flex items-center justify-center mx-auto mb-6">
          <Lock className="w-5 h-5" />
        </div>

        <h1
          className="text-2xl font-light uppercase tracking-[2px] text-[rgba(26,26,26,0.9)] mb-3"
          style={{ letterSpacing: "2px" }}
        >
          Client Portal
        </h1>

        <p className="text-sm text-neutral-600 mb-8">
          This section is protected for clients and collaborators. Please enter your access password below.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="Enter portal password"
              className="w-full px-4 py-3 border border-neutral-300 rounded-none text-sm focus:outline-none focus:border-black"
            />
            {error && (
              <p className="text-red-600 text-xs mt-2 text-left">
                Invalid access password. Please contact {portfolioConfig.profile.name} directly.
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#272727] text-white uppercase text-xs tracking-[1px] font-semibold py-3.5 hover:bg-black transition-colors flex items-center justify-center gap-2"
            style={{ letterSpacing: "1px" }}
          >
            Access Portal
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
