import { Scale, ShieldCheck, UserCheck } from "lucide-react";

export default function Features() {
  const features = [
    {
      name: "Unbiased Property Reviews",
      description:
        "We provide objective, data-backed reviews of every property, ensuring you get the full picture without the sales pitch.",
      icon: Scale,
    },
    {
      name: "Legal & Financial Checks",
      description:
        "Our experts conduct rigorous due diligence on titles, approvals, and builder financial health to protect your investment.",
      icon: ShieldCheck,
    },
    {
      name: "Expert Advisory",
      description:
        "Get personalized guidance from real estate veterans who understand market trends, valuation, and negotiation strategies.",
      icon: UserCheck,
    },
  ];

  return (
    <div className="py-24 bg-gray-50 bg-[url('/pattern-bg.svg')] bg-opacity-50" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-orange-600 font-semibold tracking-wide uppercase text-sm mb-2">
            Our Expertise
          </h2>
          <p className="text-4xl font-bold text-orange-950 mb-4">
            Everything you need to buy right
          </p>
          <p className="text-xl text-gray-600">
             We combine technology with human expertise to deliver a superior buying experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div key={feature.name} className="relative p-6 sm:p-8 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-orange-50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-orange-100 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors mb-6">
                <feature.icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                {feature.name}
              </h3>
              <p className="text-base text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
