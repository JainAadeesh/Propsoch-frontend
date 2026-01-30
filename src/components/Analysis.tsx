"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Analysis() {
  return (
    <section className="py-20 bg-gradient-to-r from-white via-blue-50 to-white" id="analysis">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Visit curated homes, negotiate smarter & buy intelligently.
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Property wizards, 200+ homes bought last year — instant credibility with actionable insights.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-2xl transition">
            <h3 className="font-bold text-xl mb-2">Primary Action</h3>
            <p className="text-gray-600 mb-4">Search bar & filters to save time and reduce irrelevant visits.</p>
            <Link href="/search" className="text-orange-600 font-semibold">Go to Search →</Link>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-2xl transition">
            <h3 className="font-bold text-xl mb-2">Credibility</h3>
            <p className="text-gray-600 mb-4">200+ homes, sample reports, and verified buyer stories.</p>
            <Link href="/reports" className="text-orange-600 font-semibold">View Sample Reports →</Link>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-2xl transition">
            <h3 className="font-bold text-xl mb-2">Get Started</h3>
            <p className="text-gray-600 mb-4">Sign up for a quick 2-minute discovery and save months.</p>
            <Link href="/get-started" className="text-orange-600 font-semibold">Start Quiz →</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
