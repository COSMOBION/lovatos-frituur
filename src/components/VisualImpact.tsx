import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

export default function VisualImpact() {
  return (
    <section className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 bg-brand-dark">
        <img
          src="https://images.unsplash.com/photo-1585325701165-351af916e581?q=80&w=2000&auto=format&fit=crop"
          alt="Close up of delicious food"
          className="w-full h-full object-cover object-center opacity-60"
          referrerPolicy="no-referrer"
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-brand-dark/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent/20 border border-brand-accent/30 text-brand-accent text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 size={14} /> Meest gekozen
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-dark-sec/80 border border-brand-dark-border text-brand-text-inverse-sec text-xs font-bold uppercase tracking-wider">
              Vers bereid
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-vegan/20 border border-brand-vegan/30 text-brand-vegan-light text-xs font-bold uppercase tracking-wider">
              Vegan opties beschikbaar
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-brand-text-inverse mb-6 leading-tight">
            Zin in iets <span className="text-brand-accent">lekkers?</span>
          </h2>
          
          <p className="text-xl text-brand-text-inverse-sec mb-10 leading-relaxed">
            Krokante frieten, huisgemaakte sauzen en unieke vegan opties. Ontdek de smaak van kwaliteit.
          </p>

          <Link
            to="/menu"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-brand-accent text-brand-dark font-bold text-lg hover:bg-brand-accent-hover transition-all shadow-[0_0_20px_rgba(245,185,66,0.2)] hover:shadow-[0_0_30px_rgba(245,185,66,0.4)] hover:-translate-y-1"
          >
            Bekijk Menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
