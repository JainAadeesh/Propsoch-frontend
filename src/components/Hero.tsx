import Link from "next/link";
import Image from "next/image";
import VideoEmbed from "./VideoEmbed";

export default function Hero() {
  return (
    <div className="relative min-h-[420px] md:min-h-[640px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.webp"
          alt="Luxury Home"
          fill
          className="object-cover"
            priority
            quality={75}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="max-w-2xl text-white">
            <p className="text-sm text-orange-300 mb-4 font-semibold tracking-wide uppercase md:hidden">Stop wasting weekends on irrelevant visits</p>
            <p className="hidden md:block text-sm text-orange-300 mb-4 font-semibold tracking-wide uppercase">Stop wasting countless weekends on irrelevant visits</p>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 drop-shadow-lg leading-tight">
              <span className="block">Visit curated homes,</span>
              <span className="block">negotiate smarter</span>
              <span className="block"><span className="bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent">&amp; buy intelligently.</span></span>
            </h1>

            <p className="mt-2 text-lg text-gray-200/95 mb-8 leading-relaxed font-medium hidden md:block">
              Get end-to-end guidance from property wizards who've helped intelligent homebuyers like you buy 200+ homes in the last year alone.
            </p>

            <div className="mb-6">
              <div className="flex gap-3 mb-4">
                <button className="px-4 py-2 bg-white/10 text-white rounded-md">Bangalore</button>
                <button className="px-4 py-2 bg-white/10 text-white rounded-md">Mumbai</button>
              </div>
              <Link href="/book-consultation" className="inline-block bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg">
                Book An Appointment
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
