import { Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Prashant Shergarh",
      role: "@TCS",
      initial: "P",
      text: "We found out about Propsoch through mutual friends... It was such a blessing to find out the numerous red flags we were unaware of. Ashish and his team do an outstanding job of helping prospective homebuyers navigate the tricky market.",
    },
    {
      name: "Jijo Narayanan",
      role: "Homebuyer",
      initial: "J", // Image suggests avatar, but initials used in design
      text: "We know that you guys went above and beyond in helping us finding our new homes. Your knowledge of market and attention to the details were impeccable. Your unique approach made the entire process stress free.",
    },
    {
      name: "Abhishek Kumar",
      role: "Homebuyer",
      initial: "A",
      text: "Prashant was my POC from Propsoch. He is so friendly and approachable. He organized a call to understand my requirements and then followed us with options... They protected our contacts saving us from spamming marketers.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="relative bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
              <div aria-hidden className="absolute -top-12 -right-12 w-44 h-44 bg-orange-50 rounded-full blur-3xl opacity-80 pointer-events-none animate-rotate"></div>
              <div aria-hidden className="absolute -bottom-8 -left-8 w-28 h-28 bg-orange-100 rounded-full blur-2xl opacity-70 pointer-events-none animate-pulse-scale"></div>

              <div className="w-12 h-12 md:w-14 md:h-14 bg-brand-purple rounded-full flex items-center justify-center text-orange-600 font-bold text-xl mb-6 ring-4 ring-orange-50 transform will-change-transform animate-pulse-scale">
                {t.initial}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {t.text}
              </p>
              <div className="mt-auto">
                 <h4 className="font-handwriting text-xl text-gray-800 mb-1 font-bold">{t.name}</h4>
                  <p className="text-orange-600 text-xs font-semibold">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
