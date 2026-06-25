'use strict';
'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const galleryImages = images && images.length > 0
    ? images
    : ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'];

  const handleNext = () => {
    setActiveIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  return (
    <div className="space-y-4">
      {/* Main Image View */}
      <div className="relative h-[400px] md:h-[500px] bg-slate-900 rounded-2xl overflow-hidden shadow-md group">
        <img
          src={galleryImages[activeIndex]}
          alt={`${title} - View ${activeIndex + 1}`}
          className="w-full h-full object-cover transition-transform duration-300"
        />

        {/* Next/Prev Arrow Overlays */}
        {galleryImages.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-secondary p-2 rounded-full shadow-md transition-colors cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-secondary p-2 rounded-full shadow-md transition-colors cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Zoom Lightbox Toggle Button */}
        <button
          onClick={() => setLightboxOpen(true)}
          className="absolute bottom-4 right-4 bg-slate-950/80 hover:bg-slate-950 text-white p-2.5 rounded-lg shadow-md transition-colors flex items-center space-x-1.5 text-xs font-bold cursor-pointer"
        >
          <Maximize2 className="h-4 w-4" />
          <span>Zoom</span>
        </button>

        {/* Slide Counter Overlay */}
        <div className="absolute bottom-4 left-4 bg-slate-950/85 text-white text-xs font-bold px-3 py-1 rounded-md">
          {activeIndex + 1} / {galleryImages.length}
        </div>
      </div>

      {/* Thumbnails list */}
      {galleryImages.length > 1 && (
        <div className="flex space-x-3 overflow-x-auto py-1">
          {galleryImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative w-24 h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                activeIndex === idx ? 'border-primary scale-95 shadow-md' : 'border-transparent hover:opacity-80'
              }`}
            >
              <img
                src={img}
                alt={`${title} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Portal Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col justify-center items-center">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="h-8 w-8" />
          </button>

          {/* Lightbox Frame */}
          <div className="relative max-w-5xl max-h-[80vh] w-full px-4">
            <img
              src={galleryImages[activeIndex]}
              alt={`${title} lightbox view`}
              className="max-w-full max-h-[80vh] mx-auto object-contain rounded"
            />

            {galleryImages.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-8 w-8" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-8 w-8" />
                </button>
              </>
            )}
          </div>

          <div className="text-white font-semibold text-sm mt-6">
            {title} &mdash; Image {activeIndex + 1} of {galleryImages.length}
          </div>
        </div>
      )}
    </div>
  );
}
