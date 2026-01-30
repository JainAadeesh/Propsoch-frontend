"use client";
import { motion } from "framer-motion";
import { Search, Home, MapPin, FileCheck, Handshake, Key } from "lucide-react";

export default function GuidedJourney() {
  const steps = [
    {
      icon: Search,
      title: "Understand Your Needs",
      description: "We deep-dive into your budget, location preferences, and deal-breakers",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: Home,
      title: "Curate Properties",
      description: "Get handpicked options that match your criteria, not spam",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: MapPin,
      title: "Expert Site Visits",
      description: "Visit with our market wizards who know every project inside-out",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: FileCheck,
      title: "Risk Analysis",
      description: "Legal, financial, and design checks to foresee hidden issues",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Handshake,
      title: "Negotiate & Book",
      description: "We negotiate on your behalf to secure the best possible deal",
      color: "from-red-500 to-red-600"
    },
    {
      icon: Key,
      title: "Loan & Legal Support",
      description: "End-to-end assistance till you get your keys",
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="journey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Your <span className="text-orange-600">Guided Journey</span> to Home Ownership
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A proven 6-step process that eliminates anxiety and decision fatigue
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-orange-200 via-orange-200 to-orange-300 transform -translate-y-1/2 z-0"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border-2 border-gray-100 relative"
              >
                
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} text-white mb-6`}>
                  <step.icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <a
            href="/book-consultation"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-orange-700 text-white px-10 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
          >
              Book Free Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
