"use client";
import Link from "next/link";
import { useState } from "react";
import { Search, Heart, Share2, ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-white/60 backdrop-blur-md border-b border-gray-200/40 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md">
              <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">+</span>
              </div>
            </div>
            <Link href="/" className="font-bold text-2xl tracking-tight text-gray-900 hover:text-orange-600 transition-colors">
              Propsoch
            </Link>
          </div>

          {/* Center Links (desktop) */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-orange-600 text-sm font-medium transition-colors pb-2 border-b-2 border-transparent hover:border-orange-600">
                Properties <ChevronDown className="ml-1 w-4 h-4 transform group-hover:rotate-180 transition-transform" />
              </button>
            </div>
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-orange-600 text-sm font-medium transition-colors pb-2 border-b-2 border-transparent hover:border-orange-600">
                Services <ChevronDown className="ml-1 w-4 h-4 transform group-hover:rotate-180 transition-transform" />
              </button>
            </div>
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-orange-600 text-sm font-medium transition-colors pb-2 border-b-2 border-transparent hover:border-orange-600">
                Resources <ChevronDown className="ml-1 w-4 h-4 transform group-hover:rotate-180 transition-transform" />
              </button>
            </div>
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-orange-600 text-sm font-medium transition-colors pb-2 border-b-2 border-transparent hover:border-orange-600">
                Company <ChevronDown className="ml-1 w-4 h-4 transform group-hover:rotate-180 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Actions (desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="w-10 h-10 rounded-lg bg-white/40 flex items-center justify-center text-gray-600 hover:bg-white/60 hover:scale-105 transition">
              <Search className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-lg bg-white/40 flex items-center justify-center text-gray-600 hover:bg-white/60 hover:scale-105 transition">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-lg bg-white/40 flex items-center justify-center text-gray-600 hover:bg-white/60 hover:scale-105 transition">
              <Heart className="w-5 h-5" />
            </button>
            <Link
              href="#"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center">
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((s) => !s)}
              className="p-2 rounded-md bg-white/40 hover:bg-white/60 transition"
            >
              {open ? <X className="w-6 h-6 text-gray-800" /> : <Menu className="w-6 h-6 text-gray-800" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      {open && (
        <div className="md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-200/40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col gap-3">
              <Link href="/properties" onClick={() => setOpen(false)} className="py-2 text-gray-800 font-medium px-3 rounded hover:bg-gray-100">
                Properties
              </Link>
              <Link href="/services" onClick={() => setOpen(false)} className="py-2 text-gray-800 font-medium px-3 rounded hover:bg-gray-100">
                Services
              </Link>
              <Link href="/resources" onClick={() => setOpen(false)} className="py-2 text-gray-800 font-medium px-3 rounded hover:bg-gray-100">
                Resources
              </Link>
              <Link href="/company" onClick={() => setOpen(false)} className="py-2 text-gray-800 font-medium px-3 rounded hover:bg-gray-100">
                Company
              </Link>

              <div className="pt-2 border-t border-gray-200/60 mt-2">
                <div className="flex items-center gap-3">
                  <button className="w-10 h-10 rounded-lg bg-white/40 flex items-center justify-center text-gray-600 hover:bg-white/60 transition">
                    <Search className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-lg bg-white/40 flex items-center justify-center text-gray-600 hover:bg-white/60 transition">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-lg bg-white/40 flex items-center justify-center text-gray-600 hover:bg-white/60 transition">
                    <Heart className="w-5 h-5" />
                  </button>
                  <Link
                    href="/get-started"
                    onClick={() => setOpen(false)}
                    className="ml-auto inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
