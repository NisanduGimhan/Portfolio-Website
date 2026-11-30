"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio.config";
import LightboxModal from "@/components/LightboxModal";
import { Mail, Github, Linkedin } from "lucide-react";

export default function AboutPage() {
  const { profile, about } = portfolioConfig;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  const openLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="site-container py-12 md:py-16">
      {/* Bio Article with Float-Right Image (Exact Leland Jansen Layout) */}
      <article className="mb-20">
        <div className="clearfix">
          {/* Floated Profile Image on Desktop */}
          {profile.aboutAvatar && (
            <div className="md:float-right md:ml-10 mb-8 md:mb-6 w-full md:w-[340px] aspect-[4/5] relative bg-neutral-100 border border-neutral-200">
              <Image
                src={profile.aboutAvatar}
                alt={profile.name}
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Heading */}
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-light text-[rgba(26,26,26,0.9)] leading-tight mb-8">
            {about.heading}
          </h1>

          {/* Bio Paragraphs */}
          <div className="space-y-6 text-[15px] md:text-[16px] text-[rgba(26,26,26,0.8)] leading-relaxed">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Social Links Row */}
          <div className="flex items-center space-x-6 mt-10 pt-6 border-t border-neutral-200 text-neutral-700">
            {profile.socials.email && (
              <a
                href={`mailto:${profile.socials.email}`}
                aria-label="Email"
                className="hover:text-[#297acc] transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            )}
            {profile.socials.github && (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-[#297acc] transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
            )}
            {profile.socials.linkedin && (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-[#297acc] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Scuba & Underwater Photography Gallery */}
      {about.gallery && about.gallery.length > 0 && (
        <section className="pt-12 border-t border-[rgba(26,26,26,0.1)]">
          <div className="mb-8">
            <h2
              className="text-xl md:text-2xl font-light uppercase tracking-[2px] text-[rgba(26,26,26,0.9)] mb-2"
              style={{ letterSpacing: "2px" }}
            >
              Photography
            </h2>
            <p className="text-sm text-neutral-500">
              A selection of underwater and nature photographs. Click any image to view in fullscreen.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {about.gallery.map((img, idx) => (
              <div
                key={idx}
                onClick={() => openLightbox(idx)}
                className="group relative aspect-[3/2] bg-neutral-100 overflow-hidden cursor-pointer border border-neutral-200"
              >
                <Image
                  src={img.src}
                  alt={img.alt || `Photo ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 text-white text-xs tracking-widest uppercase bg-black/60 px-3 py-1 backdrop-blur-sm transition-opacity">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Lightbox Modal */}
          <LightboxModal
            images={about.gallery}
            currentIndex={selectedPhotoIndex}
            isOpen={lightboxOpen}
            onClose={() => setLightboxOpen(false)}
            onNavigate={(index) => setSelectedPhotoIndex(index)}
          />
        </section>
      )}
    </div>
  );
}
