import { motion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  { text: "Beste frituur in Genk", author: "Sarah M." },
  { text: "Eindelijk goede vegan opties", author: "Tom V." },
  { text: "Altijd vers en snel", author: "Lisa D." },
  { text: "De huisgemaakte goulash is top!", author: "Jan P." },
  { text: "Vriendelijke bediening, heerlijke frieten", author: "Emma K." },
];

export default function SocialProof() {
  return (
    <section className="py-12 bg-brand-bg-sec border-y border-brand-border overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-brand-bg-sec to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-brand-bg-sec to-transparent z-10 pointer-events-none"></div>

      <div className="flex w-[200%] md:w-[150%] lg:w-[120%] animate-marquee">
        <div className="flex gap-8 px-4 justify-around w-full">
          {[...reviews, ...reviews].map((review, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-brand-bg/50 px-6 py-3 rounded-full border border-brand-border-accent min-w-max"
            >
              <div className="flex text-brand-accent">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-brand-text-sec font-medium italic">"{review.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
