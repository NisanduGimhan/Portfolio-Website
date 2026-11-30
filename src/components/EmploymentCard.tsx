import React from "react";
import Link from "next/link";
import Image from "next/image";
import { EmploymentItem } from "@/config/portfolio.config";

interface EmploymentCardProps {
  item: EmploymentItem;
}

export default function EmploymentCard({ item }: EmploymentCardProps) {
  const detailLink = `/company/${item.slug}`;

  return (
    <div className="group flex flex-col h-full text-left">
      {/* Thumbnail Container (Aspect ratio 3:2 matching original site) */}
      <Link href={detailLink} className="block relative w-full aspect-[3/2] bg-[#f8f8f8] overflow-hidden mb-4 border border-[rgba(26,26,26,0.06)]">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.company}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain p-4 bg-white transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-neutral-400 font-medium">
            {item.company}
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1">
        {/* Date Metadata */}
        <div className="text-[12px] text-[rgba(26,26,26,0.45)] mb-1">
          {item.date}
        </div>

        {/* Company Title */}
        <h3 className="text-base font-medium tracking-[1px] uppercase mb-2">
          <Link
            href={detailLink}
            className="text-[#333333] hover:text-[#297acc] transition-colors"
            style={{ letterSpacing: "1px" }}
          >
            {item.company}
          </Link>
        </h3>

        {/* Excerpt Description */}
        <p className="text-[14px] text-[rgba(26,26,26,0.7)] leading-relaxed mb-4 flex-1">
          {item.description}
        </p>

        {/* Read More Link */}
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
