"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function POMReports() {
  const items = [
    "Floor plan efficiency",
    "Builder credibility",
    "Legal risks & litigation checks",
    "Connectivity & investment potential",
    "Design and vastu considerations"
  ];

  return (
    <section className="py-12 md:py-20 bg-white" id="reports">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Peace of Mind (POM) Reports</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Detailed analyses that build trust and justify premium decisions.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.ul initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="space-y-3">
            {items.map((it, i) => (
              <li key={i} className="bg-gradient-to-r from-gray-50 to-white p-4 rounded-lg shadow-sm flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-600/10 text-orange-600 flex items-center justify-center font-semibold">{i+1}</div>
                <div className="text-gray-700">{it}</div>
              </li>
            ))}
          </motion.ul>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-gradient-to-br from-orange-600 to-orange-700 p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-3">Why POM Reports Matter</h3>
            <p className="mb-6">They reduce perceived risk, differentiate the service, and convert cautious buyers into confident ones.</p>
            <Link href="/reports" className="inline-block bg-white text-orange-600 px-6 py-3 rounded-full font-semibold">Download Sample</Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
