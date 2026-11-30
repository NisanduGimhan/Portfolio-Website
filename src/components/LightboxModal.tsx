"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GalleryImage } from "@/config/portfolio.config";

interface LightboxModalProps {
  images: GalleryImage[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function LightboxModal({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onNavigate((currentIndex - 1 + images.length) % images.length);
      }
      if (e.key === "ArrowRight") {
        onNavigate((currentIndex + 1) % images.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  if (!isOpen || !images[currentIndex]) return null;

  const currentImage = images[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8 backdrop-blur-md">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full transition-colors z-50 focus:outline-none"
        aria-label="Close"
      >
        <X className="w-8 h-8" />
      </button>

      {/* Prev button */}
      <button
        onClick={() =>
          onNavigate((currentIndex - 1 + images.length) % images.length)
        }
        className="absolute left-4 md:left-8 text-white/70 hover:text-white p-2 rounded-full transition-colors z-50 focus:outline-none"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-10 h-10" />
      </button>

      {/* Next button */}
      <button
        onClick={() => onNavigate((currentIndex + 1) % images.length)}
        className="absolute right-4 md:right-8 text-white/70 hover:text-white p-2 rounded-full transition-colors z-50 focus:outline-none"
        aria-label="Next image"
      >
        <ChevronRight className="w-10 h-10" />
      </button>

      {/* Main Image Container */}
      <div className="relative w-full max-w-5xl h-[80vh] flex flex-col items-center justify-center">
        <div className="relative w-full h-full">
          <Image
            src={currentImage.src}
            alt={currentImage.alt || `Photo ${currentIndex + 1}`}
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 95vw, 1200px"
            priority
          />
        </div>
        <div className="text-center text-white/60 text-xs mt-3 tracking-widest uppercase">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}
