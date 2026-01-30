"use client";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "What is Guided Home Buying? How does it work?",
    a: "We run a 6-step guided process — discovery, shortlisting, expert site visits, risk analysis, negotiation & booking, then loan and legal execution."
  },
  {
    q: "Will you assist with negotiations?",
    a: "Yes — our advisors negotiate on your behalf to secure the best possible deal based on market data and builder checks."
  },
  {
    q: "Do you provide legal & loan support?",
    a: "We coordinate with trusted legal and loan partners to close the transaction end-to-end."
  }
];

export default function FAQ() {
  return (
    <section className="py-20 bg-gray-900 text-white" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8">
          <h2 className="text-3xl font-bold">Frequently asked questions</h2>
          <p className="text-gray-300 mt-2">99% of buyer queries are covered below — still unsure? Book a free consultation.</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((f, i) => (
            <details key={i} className="bg-gray-800 p-6 rounded-2xl shadow-sm">
              <summary className="cursor-pointer font-semibold text-white">{f.q}</summary>
              <p className="mt-3 text-gray-300">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
