import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-32 bg-brand-dark relative overflow-hidden border-y border-brand-dark-border">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-accent/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-6xl md:text-8xl font-black text-brand-text-inverse mb-6 tracking-tighter">
            Honger?
          </h2>
          
          <p className="text-2xl md:text-3xl text-brand-text-inverse-sec mb-12 font-light">
            Bekijk het menu en kies jouw favoriet.
          </p>

          <Link
            to="/menu"
            className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-brand-accent text-brand-dark font-bold text-xl hover:bg-brand-accent-hover transition-all shadow-[0_0_30px_rgba(245,185,66,0.3)] hover:shadow-[0_0_50px_rgba(245,185,66,0.5)] hover:-translate-y-2 group"
          >
            Bekijk Menu
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
