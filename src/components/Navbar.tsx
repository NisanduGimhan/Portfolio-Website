"use client";

import React, { useState, useEffect } from "react";
import Link from "next/navigation";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { portfolioConfig } from "@/config/portfolio.config";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  const { site, navigation } = portfolioConfig;

  return (
    <>
      <header
        id="header"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "header-glass shadow-md py-4" : "bg-[#212121] py-5"
        )}
        role="banner"
      >
        <div className="max-w-[1020px] mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Site Title / Brand */}
          <div className="flex-shrink-0">
            <NextLink
              href="/"
              className="text-white text-base md:text-lg font-normal tracking-[2px] uppercase transition-opacity hover:opacity-80"
              style={{ letterSpacing: "2px" }}
            >
              {site.title}
            </NextLink>
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center space-x-6 lg:space-x-8"
            aria-label="Main Navigation"
          >
            {navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.isButton) {
                return (
                  <NextLink
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "border-2 border-white text-white uppercase text-[12px] lg:text-[13px] tracking-[2px] px-4 py-2 transition-all duration-200 font-medium",
                      isActive
                        ? "bg-white text-[#181818]"
                        : "hover:bg-white hover:text-[#181818]"
                    )}
                    style={{ letterSpacing: "2px" }}
                  >
                    {item.label}
                  </NextLink>
                );
              }

              if (item.isExternal) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 hover:text-white uppercase text-[12px] lg:text-[13px] tracking-[2px] transition-colors duration-150 inline-flex items-center gap-1"
                    style={{ letterSpacing: "2px" }}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <NextLink
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "uppercase text-[12px] lg:text-[13px] tracking-[2px] transition-colors duration-150 py-1",
                    isActive ? "text-white font-medium" : "text-white/70 hover:text-white"
                  )}
                  style={{ letterSpacing: "2px" }}
                >
                  {item.label}
                </NextLink>
              );
            })}
          </nav>

          {/* Mobile Hamburger Toggle Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-2 focus:outline-none"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <div className="space-y-1.5 w-6">
                  <span className="block w-6 h-0.5 bg-white transition-all"></span>
                  <span className="block w-6 h-0.5 bg-white transition-all"></span>
                  <span className="block w-6 h-0.5 bg-white transition-all"></span>
                </div>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Slide-in Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 bottom-0 w-[260px] bg-[#212121] z-50 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col justify-between p-8 text-left shadow-2xl",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex justify-between items-center pb-6 border-b border-white/10">
          <span className="text-white text-sm uppercase tracking-[2px] font-medium">
            Menu
          </span>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-white/80 hover:text-white"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex flex-col space-y-6 mt-8">
          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.isExternal) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white/80 hover:text-white uppercase text-sm tracking-[2px] flex items-center justify-between"
                  style={{ letterSpacing: "2px" }}
                >
                  {item.label}
                  <ArrowUpRight className="w-4 h-4 text-white/50" />
                </a>
              );
            }

            if (item.isButton) {
              return (
                <NextLink
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "border-2 border-white text-white text-center uppercase text-sm tracking-[2px] py-2.5 mt-2",
                    isActive ? "bg-white text-[#181818]" : "hover:bg-white hover:text-[#181818]"
                  )}
                  style={{ letterSpacing: "2px" }}
                >
                  {item.label}
                </NextLink>
              );
            }

            return (
              <NextLink
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "uppercase text-sm tracking-[2px] transition-colors",
                  isActive ? "text-white font-semibold" : "text-white/70 hover:text-white"
                )}
                style={{ letterSpacing: "2px" }}
              >
                {item.label}
              </NextLink>
            );
          })}
        </nav>

        <div className="pt-8 border-t border-white/10 text-xs text-white/50">
          © {new Date().getFullYear()} {site.author}
        </div>
      </div>
    </>
  );
}
