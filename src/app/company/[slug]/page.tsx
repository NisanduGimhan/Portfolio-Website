import React from "react";
import Image from "next/image";
import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio.config";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

interface CompanyPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return portfolioConfig.employment.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: CompanyPageProps) {
  const { slug } = await params;
  const item = portfolioConfig.employment.find((e) => e.slug === slug);
  if (!item) return { title: "Company Not Found" };
  return {
    title: `${item.company} — Employment`,
    description: item.description,
  };
}

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-neutral-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default async function CompanyDetailPage({ params }: CompanyPageProps) {
  const { slug } = await params;
  const { employment, profile } = portfolioConfig;
  const index = employment.findIndex((e) => e.slug === slug);

  if (index === -1) {
    return null;
  }

  const current = employment[index];
  const prev = index > 0 ? employment[index - 1] : null;
  const next = index < employment.length - 1 ? employment[index + 1] : null;

  return (
    <div className="site-container py-12 md:py-16">
      <article className="max-w-3xl mx-auto">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/employment"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[1px] text-neutral-500 hover:text-black transition-colors"
            style={{ letterSpacing: "1px" }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Employment
          </Link>
        </div>

        {/* Header Metadata */}
        <div className="border-b border-neutral-200 pb-8 mb-8">
          <div className="text-xs uppercase tracking-wider text-neutral-400 mb-2">
            {profile.name} • {current.date}
          </div>
          <h1 className="text-3xl md:text-5xl font-light text-[rgba(26,26,26,0.9)] tracking-tight mb-4">
            {current.company}
          </h1>
          <div className="text-lg text-neutral-600 font-normal">
            {current.role}
          </div>
          {current.period && current.period !== current.date && (
            <div className="text-sm text-neutral-400 mt-1">
              {current.period}
            </div>
          )}
        </div>

        {/* Featured Image / Company Logo */}
        {current.image && (
          <div className="relative w-full max-w-sm mx-auto aspect-[16/9] bg-white mb-10 overflow-hidden border border-neutral-200 p-6 flex items-center justify-center">
            <Image
              src={current.image}
              alt={current.company}
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 1024px) 100vw, 400px"
            />
          </div>
        )}

        {/* Article Body Content */}
        <div className="space-y-6 text-[16px] text-[rgba(26,26,26,0.8)] leading-relaxed mb-12">
          {current.fullContent?.paragraphs && current.fullContent.paragraphs.length > 0 ? (
            current.fullContent.paragraphs.map((para, i) => (
              <p key={i} className="whitespace-pre-line">
                {renderFormattedText(para)}
              </p>
            ))
          ) : (
            <p className="whitespace-pre-line">{current.description}</p>
          )}

          {/* Source Link */}
          {current.fullContent?.sourceLink && (
            <div className="pt-4">
              <span className="font-medium text-neutral-800">Company Website Link: </span>
              <a
                href={current.fullContent.sourceLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#297acc] hover:underline inline-flex items-center gap-1 text-sm break-all"
              >
                {current.fullContent.sourceLink}
                <ExternalLink className="w-3.5 h-3.5 inline" />
              </a>
            </div>
          )}
        </div>

        {/* Additional Images if present */}
        {current.fullContent?.images && current.fullContent.images.length > 0 && (
          <div className="space-y-4 mb-12">
            <h3 className="text-xs uppercase tracking-wider text-neutral-500 font-medium">
              Company Media & Workplace
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {current.fullContent.images.map((img, i) => (
                <div key={i} className="relative aspect-[3/2] bg-neutral-100 border border-neutral-200 overflow-hidden">
                  <Image
                    src={img}
                    alt={`${current.company} detail ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Prev / Next Navigation Bar */}
        <div className="border-t border-neutral-200 pt-8 mt-12 flex items-center justify-between">
          {prev ? (
            <Link
              href={`/company/${prev.slug}`}
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-wider text-neutral-600 hover:text-black transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <div>
                <div className="text-[10px] text-neutral-400">Previous</div>
                <div className="font-medium">{prev.company}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/company/${next.slug}`}
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-wider text-neutral-600 hover:text-black transition-colors text-right"
            >
              <div>
                <div className="text-[10px] text-neutral-400">Next</div>
                <div className="font-medium">{next.company}</div>
              </div>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </article>
    </div>
  );
}
