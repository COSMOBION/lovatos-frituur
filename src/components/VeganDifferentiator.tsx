import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Leaf, Check } from "lucide-react";

const highlights = [
  "Vegan stoofvlees",
  "Vegan goulash",
  "Vegan snacks",
  "Vegan sauzen",
];

export default function VeganDifferentiator() {
  return (
    <section className="py-24 bg-brand-bg-sec relative overflow-hidden">
      {/* Decorative Green Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-vegan/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-vegan/20 border border-brand-vegan/30 text-brand-vegan-light font-bold text-sm uppercase tracking-wider mb-6">
              <Leaf size={16} /> 100% Plantaardig
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-brand-text mb-6 leading-tight">
              Vegan frituur? Ja. <br />
              <span className="text-brand-vegan-light">En het is beter.</span>
            </h2>
            
            <p className="text-xl text-brand-text-sec mb-10 leading-relaxed">
              Bij Lovato’s combineren we de klassieke frituur met moderne keuzes. Onze vegan snacks en sauzen maken ons uniek in Genk.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-lg font-medium text-brand-text">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-vegan/20 flex items-center justify-center text-brand-vegan-light">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <Link
              to="/menu"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-brand-accent text-brand-dark font-bold text-lg hover:bg-brand-accent-hover transition-all shadow-[0_0_20px_rgba(245,185,66,0.3)] hover:shadow-[0_0_30px_rgba(245,185,66,0.5)] hover:-translate-y-1"
            >
              Ontdek vegan menu
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border border-brand-border-accent bg-brand-bg relative">
              <img
                src="https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?q=80&w=1000&auto=format&fit=crop"
                alt="Vegan food"
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent"></div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-brand-card border border-brand-border-accent p-6 rounded-2xl shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-vegan/20 rounded-full flex items-center justify-center text-brand-vegan-light">
                  <Leaf size={24} />
                </div>
                <div>
                  <p className="text-sm text-brand-text-sec font-medium">Plantaardig</p>
                  <p className="text-xl font-bold text-brand-text">100% Vegan</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
