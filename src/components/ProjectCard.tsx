import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ProjectItem } from "@/config/portfolio.config";
import { Play } from "lucide-react";

interface ProjectCardProps {
  item: ProjectItem;
  layout?: "grid" | "list";
}

export default function ProjectCard({ item, layout = "grid" }: ProjectCardProps) {
  const detailLink = `/project/${item.slug}`;

  if (layout === "list") {
    return (
      <div className="group flex flex-col md:flex-row gap-6 md:gap-8 items-start py-8 border-b border-[rgba(26,26,26,0.08)] last:border-b-0">
        {/* 35% Column Image on Desktop */}
        <Link
          href={detailLink}
          className="relative w-full md:w-[35%] aspect-[3/2] bg-[#fbfbfb] overflow-hidden flex-shrink-0 border border-[rgba(26,26,26,0.06)] p-2.5 sm:p-3 flex items-center justify-center"
        >
          {item.image ? (
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, 35vw"
              className="object-contain p-2.5 sm:p-3 transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-neutral-400 font-medium">
              {item.title}
            </div>
          )}
          {(item.videoUrl || item.fullContent?.videoUrl) && (
            <div className="absolute bottom-2 right-2 bg-neutral-900/90 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 flex items-center gap-1.5 uppercase tracking-wider border border-white/20 shadow-xs">
              <Play className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
              <span>Video Demo</span>
            </div>
          )}
        </Link>

        {/* 65% Column Content on Desktop */}
        <div className="w-full md:w-[65%] flex flex-col text-left">
          {/* Metadata row: Category & Date */}
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[rgba(26,26,26,0.45)] mb-1">
            {item.category && (
              <span
                className={`uppercase tracking-wider font-medium ${
                  item.category === "Client Work"
                    ? "text-amber-700 bg-amber-50 px-2 py-0.5 border border-amber-200 text-[11px]"
                    : "text-[#297acc]"
                }`}
              >
                {item.category}
              </span>
            )}
            {item.category && item.date && <span>•</span>}
            {item.date && <span>{item.date}</span>}
            {(item.videoUrl || item.fullContent?.videoUrl) && (
              <>
                <span>•</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-200 uppercase tracking-wider">
                  <Play className="w-2.5 h-2.5 fill-current" />
                  Video Walkthrough
                </span>
              </>
            )}
          </div>

          {/* Project Title */}
          <h3 className="text-lg font-medium tracking-[1px] uppercase mb-2">
            <Link
              href={detailLink}
              className="text-[#333333] hover:text-[#297acc] transition-colors"
              style={{ letterSpacing: "1px" }}
            >
              {item.title}
            </Link>
          </h3>

          {/* Excerpt */}
          {item.description && (
            <p className="text-[14px] text-[rgba(26,26,26,0.7)] leading-relaxed mb-4">
              {item.description}
            </p>
          )}

          {/* Read More */}
          <div>
            <Link
              href={detailLink}
              className="text-[13px] text-[#297acc] hover:underline inline-flex items-center gap-1 font-medium"
            >
              Read more →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Grid Layout (default, matching Home & featured)
  return (
    <div className="group flex flex-col h-full text-left">
      {/* Thumbnail Container (Aspect ratio 3:2) */}
      <Link
        href={detailLink}
        className="block relative w-full aspect-[3/2] bg-[#fbfbfb] overflow-hidden mb-4 border border-[rgba(26,26,26,0.06)] p-2.5 sm:p-3 flex items-center justify-center"
      >
        {item.image ? (
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain p-2.5 sm:p-3 transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-neutral-400 font-medium">
            {item.title}
          </div>
        )}
        {(item.videoUrl || item.fullContent?.videoUrl) && (
          <div className="absolute bottom-2 right-2 bg-neutral-900/90 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 flex items-center gap-1.5 uppercase tracking-wider border border-white/20 shadow-xs">
            <Play className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
            <span>Video Demo</span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1">
        {/* Date & Category */}
        <div className="flex flex-wrap items-center gap-2 text-[12px] text-[rgba(26,26,26,0.45)] mb-1">
          {item.category && (
            <span
              className={`uppercase tracking-wider font-medium ${
                item.category === "Client Work"
                  ? "text-amber-700 bg-amber-50 px-1.5 py-0.5 border border-amber-200 text-[10px]"
                  : "text-[#297acc]"
              }`}
            >
              {item.category}
            </span>
          )}
          {item.category && item.date && <span>•</span>}
          {item.date && <span>{item.date}</span>}
          {(item.videoUrl || item.fullContent?.videoUrl) && (
            <>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 bg-emerald-50 px-1.5 py-0.5 border border-emerald-200 uppercase tracking-wider">
                <Play className="w-2 h-2 fill-current" />
                Video
              </span>
            </>
          )}
        </div>

        {/* Project Title */}
        <h3 className="text-base font-medium tracking-[1px] uppercase mb-2">
          <Link
            href={detailLink}
            className="text-[#333333] hover:text-[#297acc] transition-colors"
            style={{ letterSpacing: "1px" }}
          >
            {item.title}
          </Link>
        </h3>

        {/* Description */}
        {item.description && (
          <p className="text-[14px] text-[rgba(26,26,26,0.7)] leading-relaxed mb-4 flex-1">
            {item.description}
          </p>
        )}

        {/* Read More */}
        <div>
          <Link
            href={detailLink}
            className="text-[13px] text-[#297acc] hover:underline inline-flex items-center gap-1 font-medium"
          >
            Read more →
          </Link>
        </div>
      </div>
    </div>
  );
}
