"use client";

import React from "react";
import { ProjectItem } from "@/config/portfolio.config";
import {
  Code2,
  Briefcase,
  Layers,
  ArrowRight,
} from "lucide-react";

interface ProjectContentRendererProps {
  project: ProjectItem;
}

// Format bold text (**text**), inline code (`code`), and auto-bold label before colon
function renderFormattedInline(text: string): React.ReactNode {
  // If line has no bold markers, but has "Title: Description" format, bold the title
  if (!text.includes("**")) {
    const colonMatch = text.match(/^([A-Za-z0-9\s&/\-_()]+):\s*(.+)$/);
    if (colonMatch && colonMatch[1].length < 60) {
      return (
        <>
          <strong className="font-semibold text-neutral-900">{colonMatch[1]}: </strong>
          {renderFormattedInline(colonMatch[2])}
        </>
      );
    }
  }

  // Split by bold (**...**) and code (`...`)
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-neutral-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 mx-0.5 bg-neutral-100 border border-neutral-200 rounded text-xs font-mono text-neutral-800"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

// Parse categorized tech stack from text block
function parseTechStackText(text: string): { category: string; items: string[] }[] {
  const lines = text.split("\n");
  const result: { category: string; items: string[] }[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // Single-line header like "Tech Stack:"
    if (
      line.toLowerCase() === "tech stack:" ||
      line.toLowerCase() === "core technology stack:" ||
      line.toLowerCase() === "tech stack"
    ) {
      continue;
    }

    if (line.includes(":")) {
      const colonIdx = line.indexOf(":");
      let category = line.substring(0, colonIdx).replace(/^[-•*🔹]\s*/, "").trim();
      const itemsStr = line.substring(colonIdx + 1).trim();

      if (category.toLowerCase() === "tech stack" || category.toLowerCase() === "core technology stack") {
        category = "Technologies";
      }

      const items = itemsStr
        .split(/[,|•]/)
        .map((s) => s.trim())
        .filter((s) => s.length > 0);

      if (items.length > 0) {
        result.push({ category, items });
      }
    } else {
      const items = line
        .split(/[,|•]/)
        .map((s) => s.trim())
        .filter((s) => s.length > 0);
      if (items.length > 0) {
        result.push({ category: "Technologies", items });
      }
    }
  }

  return result;
}

export default function ProjectContentRenderer({ project }: ProjectContentRendererProps) {
  const { fullContent, description } = project;
  const paragraphs = fullContent?.paragraphs || (description ? [description] : []);

  // Check if role is explicitly in structured field or found in text
  let roleText = fullContent?.role;
  let techStackRaw: string | null = null;
  const contentParagraphs: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!roleText && (trimmed.startsWith("Role -") || trimmed.startsWith("Role:"))) {
      roleText = trimmed.replace(/^Role\s*[-:]\s*/i, "").trim();
    } else if (
      trimmed.startsWith("Tech Stack:") ||
      trimmed.startsWith("Core Technology Stack:") ||
      (trimmed.includes("Backend:") && trimmed.includes("Cloud"))
    ) {
      techStackRaw = trimmed;
    } else {
      contentParagraphs.push(para);
    }
  }

  return (
    <div className="space-y-8 text-[15px] md:text-[16px] text-[rgba(26,26,26,0.8)] leading-relaxed">
      {/* Role Callout Card (if specified) */}
      {roleText && (
        <div className="p-4 bg-neutral-50 border-l-4 border-[#297acc] flex items-start gap-3 my-4">
          <Briefcase className="w-5 h-5 text-[#297acc] shrink-0 mt-0.5" />
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-[#297acc] mb-0.5">
              Role & Contribution
            </div>
            <div className="text-sm font-medium text-neutral-800">
              {roleText}
            </div>
          </div>
        </div>
      )}

      {/* Render Main Content Paragraphs & Sections */}
      {contentParagraphs.map((para, pIdx) => {
        const trimmed = para.trim();

        // 1. Major Section Heading (e.g. "What I Built", "What You Did", "## Heading")
        if (
          trimmed === "What I Built" ||
          trimmed === "What You Did" ||
          trimmed.startsWith("## ") ||
          trimmed.startsWith("### What")
        ) {
          const headingText = trimmed.replace(/^#{2,3}\s*/, "");
          return (
            <div key={pIdx} className="pt-6 border-t border-neutral-200 mt-10 mb-4">
              <h2 className="text-xl md:text-2xl font-light text-neutral-900 uppercase tracking-[1.5px] flex items-center gap-2.5">
                <Layers className="w-5 h-5 text-[#297acc]" />
                {headingText}
              </h2>
            </div>
          );
        }

        // 2. Sub-section / Feature Card (e.g. "A. Payment & Order Management System")
        if (
          /^[A-Z]\.\s+/.test(trimmed) ||
          /^\d+\.\s+/.test(trimmed) ||
          trimmed.startsWith("Quick Survey Subsystem")
        ) {
          const lines = trimmed.split("\n").filter((l) => l.trim().length > 0);
          const titleLine = lines[0];
          const remainingLines = lines.slice(1);

          // If subsection title alone without body
          if (remainingLines.length === 0) {
            return (
              <div key={pIdx} className="pt-4 mt-6 mb-2">
                <h3 className="text-lg md:text-xl font-medium text-neutral-900 tracking-wide">
                  {renderFormattedInline(titleLine)}
                </h3>
              </div>
            );
          }

          return (
            <div
              key={pIdx}
              className="p-6 md:p-8 bg-neutral-50/50 border border-neutral-200/90 my-6"
            >
              <h3 className="text-lg md:text-xl font-medium text-neutral-900 tracking-wide mb-4">
                {renderFormattedInline(titleLine)}
              </h3>

              <div className="space-y-3.5 text-neutral-700">
                {remainingLines.map((line, lIdx) => {
                  const lineTrimmed = line.trim();

                  // State Machine / Flow Pipeline (e.g., PENDING → PAID → ...)
                  if (lineTrimmed.includes("→") && lineTrimmed.split("→").length >= 3) {
                    const steps = lineTrimmed
                      .split("→")
                      .map((s) => s.trim())
                      .filter((s) => s.length > 0);

                    return (
                      <div
                        key={lIdx}
                        className="my-4 p-3 bg-neutral-900 text-white overflow-x-auto rounded-none border border-neutral-800"
                      >
                        <div className="flex items-center gap-2 text-xs font-mono tracking-wider whitespace-nowrap">
                          {steps.map((step, sIdx) => (
                            <React.Fragment key={sIdx}>
                              <span className="bg-neutral-800 px-2.5 py-1 text-emerald-400 border border-neutral-700">
                                {step}
                              </span>
                              {sIdx < steps.length - 1 && (
                                <ArrowRight className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  // Bullet Points or Key-Value Details (clean standard bullet, no circle icon)
                  if (
                    lineTrimmed.startsWith("•") ||
                    lineTrimmed.startsWith("-") ||
                    lineTrimmed.startsWith("🔹") ||
                    /^[A-Za-z\s]+:/.test(lineTrimmed)
                  ) {
                    return (
                      <div key={lIdx} className="flex items-start gap-2.5 my-2">
                        <span className="text-neutral-400 font-bold select-none shrink-0 mt-0.5">•</span>
                        <div className="leading-relaxed">
                          {renderFormattedInline(lineTrimmed.replace(/^[-•*🔹]\s*/, ""))}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <p key={lIdx} className="leading-relaxed">
                      {renderFormattedInline(lineTrimmed)}
                    </p>
                  );
                })}
              </div>
            </div>
          );
        }

        // 3. Standard Paragraph with bullet points or formatted lines
        const lines = trimmed.split("\n").filter((l) => l.trim().length > 0);

        // Check if all lines are bullets or some lines are bullets
        if (lines.some((l) => l.trim().startsWith("•") || l.trim().startsWith("🔹") || l.trim().startsWith("-"))) {
          return (
            <div key={pIdx} className="space-y-3 my-4">
              {lines.map((line, lIdx) => {
                const lineTrimmed = line.trim();
                if (lineTrimmed.startsWith("•") || lineTrimmed.startsWith("🔹") || lineTrimmed.startsWith("-")) {
                  return (
                    <div key={lIdx} className="flex items-start gap-2.5">
                      <span className="text-neutral-400 font-bold select-none shrink-0 mt-0.5">•</span>
                      <div className="leading-relaxed">
                        {renderFormattedInline(lineTrimmed.replace(/^[-•*🔹]\s*/, ""))}
                      </div>
                    </div>
                  );
                }
                return (
                  <p key={lIdx} className="leading-relaxed">
                    {renderFormattedInline(lineTrimmed)}
                  </p>
                );
              })}
            </div>
          );
        }

        // Standard Paragraph
        return (
          <p key={pIdx} className="whitespace-pre-line leading-relaxed">
            {renderFormattedInline(trimmed)}
          </p>
        );
      })}

      {/* Tech Stack Block placed at the bottom */}
      {techStackRaw && (
        <div className="pt-8 border-t border-neutral-200 mt-12">
          <div className="p-6 bg-neutral-50/80 border border-neutral-200">
            <div className="text-xs font-semibold uppercase tracking-[1.5px] text-neutral-500 mb-5 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#297acc]" />
              <span>Technologies & Core Architecture</span>
            </div>
            <div className="space-y-4">
              {parseTechStackText(techStackRaw).map((cat, cIdx) => (
                <div
                  key={cIdx}
                  className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 sm:w-44 shrink-0 pt-1">
                    {cat.category}:
                  </span>
                  <div className="flex flex-wrap gap-1.5 flex-1">
                    {cat.items.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="bg-white px-2.5 py-1 text-xs font-medium text-neutral-800 border border-neutral-300 rounded-none shadow-2xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
