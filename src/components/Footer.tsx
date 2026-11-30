"use client";

import React from "react";
import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio.config";
import { ChevronUp, Mail, Linkedin } from "lucide-react";

export default function Footer() {
  const { footer, profile } = portfolioConfig;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer id="footer" className="mt-20 border-t border-[rgba(26,26,26,0.1)] py-16 text-center" role="contentinfo">
      <div className="site-container flex flex-col items-center">
        {/* Back to Top */}
        <div className="mb-8">
          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-[2px] text-neutral-500 hover:text-neutral-900 transition-colors"
            style={{ letterSpacing: "2px" }}
          >
            <ChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            {footer.backToTopText}
          </button>
        </div>

        {/* Secondary Navigation */}
        <nav className="flex flex-wrap items-center justify-center gap-6 md:gap-8 mb-8 text-[13px] uppercase tracking-[1px] text-neutral-600">
          {footer.secondaryNav.map((item) => {
            if (item.isExternal) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black transition-colors"
                  style={{ letterSpacing: "1px" }}
                >
                  {item.label}
                </a>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-black transition-colors"
                style={{ letterSpacing: "1px" }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Social Links */}
        <div className="flex items-center justify-center space-x-6 mb-8 text-neutral-600">
          {profile.socials.email && (
            <a
              href={`mailto:${profile.socials.email}`}
              aria-label="Email"
              className="hover:text-black transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          )}
          {profile.socials.linkedin && (
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-black transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          )}
        </div>

        {/* Copyright */}
        <div className="text-xs text-neutral-400 tracking-wider">
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
}
