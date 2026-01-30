"use client";
import { motion } from "framer-motion";
import { Calculator, Filter, BarChart3, Award, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PlatformTools() {
  const tools = [
    {
      icon: Calculator,
      title: "Fair Price Calculator",
      description: "Know if you're overpaying with our proprietary pricing algorithm",
      link: "/tools/price-calculator",
      badge: "Free Tool"
    },
    {
      icon: Award,
      title: "PropScore Ranking",
      description: "AI-powered scoring system that ranks properties objectively",
      link: "/tools/propscore",
      badge: "Exclusive"
    },
    {
      icon: Filter,
      title: "Advanced Filters",
      description: "80+ data points to find your perfect match in seconds",
      link: "/properties",
      badge: "Smart Search"
    },
    {
      icon: BarChart3,
      title: "Comparison Tool",
      description: "Side-by-side analysis of floor plans, pricing, and ROI potential",
      link: "/tools/compare",
      badge: "Pro Feature"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white" id="tools">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Platform Features
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Powerful Tools at Your Fingertips
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get immediate value before you even commit. Our platform provides transparency you won't find anywhere else.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <Link href={tool.link}>
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md hover:shadow-2xl transition-all border border-gray-100 h-full relative overflow-hidden">
                    <div className="absolute top-4 right-4">
                    <span className="bg-orange-600/10 text-orange-600 px-3 py-1 rounded-full text-xs font-semibold">
                      {tool.badge}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-600 to-orange-700 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                        <tool.icon className="w-8 h-8" />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                        {tool.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">{tool.description}</p>
                      
                      <div className="flex items-center text-orange-600 font-semibold group-hover:gap-3 gap-2 transition-all">
                        Try it now
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </div>

                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-3xl p-12 text-center text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4">Ready to explore properties?</h3>
            <p className="text-xl mb-8 text-orange-100">
              Access our full database of verified listings with detailed analysis
            </p>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all shadow-xl transform hover:scale-105"
            >
              Browse Properties
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
