"use client";
import { motion } from "framer-motion";
import { TrendingUp, Clock, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ValueProposition() {
  const benefits = [
    {
      icon: TrendingUp,
      value: "₹4.78L",
      label: "Average Savings",
      description: "Data-driven negotiation gets you the best price"
    },
    {
      icon: Clock,
      value: "3 Months",
      label: "Time Saved",
      description: "Skip irrelevant visits with curated options"
    },
    {
      icon: Users,
      value: "1000+",
      label: "Happy Buyers",
      description: "From Google, Amazon, Peak XV & more"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 via-white to-orange-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
      <div className="absolute top-20 left-10 w-72 h-72 bg-orange-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-200 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why 90% of Our Buyers Close Within{" "}
            <span className="text-orange-600">25 Days</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine expert guidance with data intelligence to deliver quantifiable results
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-orange-600 to-orange-700 text-white mb-6">
                <benefit.icon className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">{benefit.value}</div>
              <div className="text-lg font-semibold text-orange-600 mb-3">{benefit.label}</div>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link
            href="/get-started"
            className="inline-flex items-center gap-2 bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Start Saving Today
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
