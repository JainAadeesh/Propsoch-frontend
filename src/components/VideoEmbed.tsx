"use client";
import React from "react";
import Image from "next/image";

export default function VideoEmbed() {
  const thumb = "https://img.youtube.com/vi/RqBYQJRqUXs/maxresdefault.jpg";

  return (
    <div className="max-w-md lg:max-w-none mx-auto px-4 sm:px-6 lg:px-0 py-6">
      <div className="relative group w-full lg:w-[520px] mx-auto">
        {/* decorative shapes */}
        <div aria-hidden className="absolute -top-6 -left-6 w-24 h-24 bg-orange-50 rounded-xl blur-2xl opacity-80 float-slow"></div>
        <div aria-hidden className="absolute -bottom-6 -right-6 w-28 h-28 bg-orange-100 rounded-xl blur-3xl opacity-70 float-slow"></div>

        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-black/5">
          {/* poster behind iframe for nicer thumbnail while loading */}
          <div className="relative" style={{ paddingBottom: '56.25%' }}>
            <Image
              src={thumb}
              alt="Video poster"
              fill
              className="absolute inset-0 object-cover"
              sizes="(max-width: 768px) 100vw, 520px"
            />

            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/RqBYQJRqUXs?rel=0"
              title="Propsoch Overview"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        {/* Play overlay (visual only, pointer-events-none so iframe remains clickable) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
            <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
