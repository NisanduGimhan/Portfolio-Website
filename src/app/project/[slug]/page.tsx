import React from "react";
import Image from "next/image";
import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio.config";
import { ArrowLeft, ArrowRight, ExternalLink, Video } from "lucide-react";
import ProjectContentRenderer from "@/components/ProjectContentRenderer";

function getEmbedUrl(url: string): string | null {
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i
  );
  if (ytMatch && ytMatch[1]) {
    return `https://www.youtube-nocookie.com/embed/${ytMatch[1]}`;
  }

  const loomMatch = url.match(/loom\.com\/(?:share|embed)\/([a-f0-9]+)/i);
  if (loomMatch && loomMatch[1]) {
    return `https://www.loom.com/embed/${loomMatch[1]}`;
  }

  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/i);
  if (vimeoMatch && vimeoMatch[1]) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }

  return null;
}

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return portfolioConfig.projects.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const item = portfolioConfig.projects.find((p) => p.slug === slug);
  if (!item) return { title: "Project Not Found" };
  return {
    title: `${item.title} — Projects`,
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

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const { projects, profile } = portfolioConfig;
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return null;
  }

  const current = projects[index];
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <div className="site-container py-12 md:py-16">
      <article className="max-w-3xl mx-auto">
        {/* Back to Projects */}
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[1px] text-neutral-500 hover:text-black transition-colors"
            style={{ letterSpacing: "1px" }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
        </div>

        {/* Header Metadata */}
        <div className="border-b border-neutral-200 pb-8 mb-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-neutral-400 mb-2">
            <span>{profile.name}</span>
            <span>•</span>
            <span>{current.date}</span>
            {current.category && (
              <>
                <span>•</span>
                <span className="text-[#297acc] font-medium">{current.category}</span>
              </>
            )}
          </div>
          <h1 className="text-3xl md:text-5xl font-light text-[rgba(26,26,26,0.9)] tracking-tight mb-4">
            {current.title}
          </h1>
          {current.description && (
            <div className="text-lg text-neutral-600 font-normal">
              {current.description}
            </div>
          )}
        </div>

        {/* Media Showcase (Interactive Video Walkthrough or Screenshot) */}
        {(() => {
          const videoUrl = current.videoUrl || current.fullContent?.videoUrl;
          const embedUrl = videoUrl ? getEmbedUrl(videoUrl) : null;

          if (videoUrl) {
            return (
              <div className="mb-12">
                {/* Showcase Mockup Window Header */}
                <div className="bg-[#1f1f1f] text-neutral-300 px-4 py-2.5 flex items-center justify-between border-t border-x border-neutral-800">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] inline-block"></span>
                    </div>
                    <div className="bg-neutral-800/90 px-3 py-0.5 text-[11px] font-mono text-neutral-300 border border-neutral-700/60 hidden sm:inline-block">
                      {current.slug} • Live Walkthrough Demo
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-400 uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>1080p Walkthrough</span>
                  </div>
                </div>

                {/* Video Player Frame */}
                <div className="relative w-full aspect-video bg-black overflow-hidden border-b border-x border-neutral-800 shadow-md flex items-center justify-center">
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      title={`${current.title} Video Walkthrough`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  ) : (
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={current.image}
                      className="w-full h-full object-contain"
                    >
                      <source src={videoUrl} type="video/mp4" />
                      <source src={videoUrl} type="video/webm" />
                      Your browser does not support the video tag.
                    </video>
                  )}
                </div>

                <div className="mt-2 text-right">
                  <span className="text-[11px] text-neutral-400 font-normal">
                    Press play to preview navigation, animations, and live responsive layout
                  </span>
                </div>
              </div>
            );
          }

          if (current.image) {
            return (
              <div className="relative w-full aspect-[16/10] bg-[#fbfbfb] mb-10 overflow-hidden border border-neutral-200 p-2 sm:p-4 flex items-center justify-center">
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  className="object-contain p-2 sm:p-4"
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                />
              </div>
            );
          }

          return null;
        })()}

        {/* Project Content & Architecture Walkthrough */}
        <div className="mb-12">
          <ProjectContentRenderer project={current} />

          {/* External Source Link */}
          {current.fullContent?.sourceLink && (
            <div className="pt-6 border-t border-neutral-200 mt-8">
              <span className="font-medium text-neutral-800">Source: </span>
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

        {/* Additional Images / Gallery */}
        {((current.videoUrl && current.image) || (current.fullContent?.images && current.fullContent.images.length > 0)) && (
          <div className="space-y-6 mb-12">
            <h3 className="text-xs uppercase tracking-wider text-neutral-400 font-medium">
              Project Media & Still Screenshots
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {current.videoUrl && current.image && (
                <div className="relative aspect-[16/10] bg-[#fbfbfb] border border-neutral-200 overflow-hidden p-2 flex items-center justify-center">
                  <Image
                    src={current.image}
                    alt={`${current.title} screenshot`}
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
              )}
              {current.fullContent?.images?.map((img, i) => (
                <div key={i} className="relative aspect-[16/10] bg-[#fbfbfb] border border-neutral-200 overflow-hidden p-2 flex items-center justify-center">
                  <Image
                    src={img}
                    alt={`${current.title} media ${i + 1}`}
                    fill
                    className="object-contain p-2"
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
              href={`/project/${prev.slug}`}
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-wider text-neutral-600 hover:text-black transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <div>
                <div className="text-[10px] text-neutral-400">Previous</div>
                <div className="font-medium">{prev.title}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/project/${next.slug}`}
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-wider text-neutral-600 hover:text-black transition-colors text-right"
            >
              <div>
                <div className="text-[10px] text-neutral-400">Next</div>
                <div className="font-medium">{next.title}</div>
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
