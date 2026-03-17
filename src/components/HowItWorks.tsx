import { motion } from "motion/react";
import { Utensils, MapPin, Smile } from "lucide-react";

const steps = [
  {
    icon: <Utensils className="w-10 h-10 text-brand-accent" />,
    title: "Kies je eten",
    text: "Bekijk ons menu en kies uit klassieke of vegan opties.",
  },
  {
    icon: <MapPin className="w-10 h-10 text-brand-accent-hover" />,
    title: "Kom langs of bestel",
    text: "Bezoek ons in Genk of bestel gemakkelijk vooraf.",
  },
  {
    icon: <Smile className="w-10 h-10 text-brand-accent-deep" />,
    title: "Geniet",
    text: "Proef de beste frieten en huisgemaakte gerechten.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-brand-text">Hoe het werkt</h2>
          <p className="text-brand-text-sec text-lg max-w-2xl mx-auto">
            Snel, simpel en altijd lekker.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-brand-bg via-brand-border to-brand-bg z-0"></div>

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full bg-brand-card border border-brand-border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-black/5">
                {step.icon}
              </div>
              <div className="bg-brand-accent text-brand-dark w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg absolute top-0 right-1/2 translate-x-12 -translate-y-2 border-4 border-brand-bg">
                {i + 1}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-brand-text">{step.title}</h3>
              <p className="text-brand-text-sec max-w-xs">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
