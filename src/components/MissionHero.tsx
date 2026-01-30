"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import VideoModal from "./VideoModal";

export default function MissionHero() {
  const [open, setOpen] = useState(false);
  const thumb = "https://i.ytimg.com/vi/RqBYQJRqUXs/hqdefault.jpg";

  return (
    <section className="relative overflow-hidden bg-[#f5efe8] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              <span className="block text-orange-600 font-handwriting text-2xl">Transforming</span>
              <span className="block text-orange-600">YOUR VISION, <span className="text-gray-900">OUR MISSION</span></span>
            </h1>

            <p className="mt-6 text-gray-700 max-w-xl">
              We help homebuyers discover trusted properties through data-driven insights, verified site checks and end-to-end advisory — so you buy with confidence.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/get-started" className="inline-flex items-center px-6 py-3 bg-orange-600 text-white rounded-full shadow">Get Started</Link>
              <Link href="/book-consultation" className="inline-flex items-center px-6 py-3 border border-orange-600 text-orange-600 rounded-full">Book Consultation</Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-md">
              <button onClick={() => setOpen(true)} className="group block w-full rounded-lg overflow-hidden shadow-xl border border-gray-200">
                <div className="relative w-full h-56 md:h-72 bg-gray-200">
                    <div className="absolute inset-0">
                      <Image src={thumb} alt="Mission video thumbnail" fill className="object-cover" sizes="(max-width: 768px) 100vw, 320px" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="w-16 h-16 rounded-full bg-black/70 text-white flex items-center justify-center transform"
                        animate={open ? { scale: 0.92, opacity: 0.9 } : { scale: 1, opacity: 1 }}
                        transition={{ duration: 0.12, ease: 'easeOut' }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                          <path fillRule="evenodd" d="M6.5 5.5v13l11-6.5-11-6.5z" clipRule="evenodd" />
                        </svg>
                      </motion.div>
                    </div>
                </div>
              </button>
              <div className="absolute -bottom-6 left-4 hidden md:block w-24 h-24 rounded-full bg-orange-200 opacity-80" />
            </div>
          </div>
        </div>
      </div>

      <VideoModal videoId="RqBYQJRqUXs" open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
