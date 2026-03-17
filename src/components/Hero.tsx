import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Leaf, Award, Clock, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 bg-brand-dark">
        <img
          src="/hero.png"
          alt="Frituur Lovato's"
          className="w-full h-full object-cover object-center opacity-60"
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-brand-dark/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center mt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-dark-sec/80 border border-brand-accent/30 text-brand-accent text-sm font-medium mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
            </span>
            Vandaag open tot 21:00
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-brand-text-inverse mb-6 leading-[1.1]">
            De Beste Frieten <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-accent-deep">
              in Genk
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-brand-text-inverse-sec mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            100% plantaardig gebakken. Klassieke smaak, moderne kwaliteit.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              to="/menu"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-accent text-brand-dark font-bold text-lg hover:bg-brand-accent-hover transition-all shadow-[0_0_20px_rgba(245,185,66,0.3)] hover:shadow-[0_0_30px_rgba(245,185,66,0.5)] hover:-translate-y-1"
            >
              Bekijk Menu
            </Link>
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent border-2 border-brand-accent/50 text-brand-accent font-bold text-lg hover:border-brand-accent hover:bg-brand-accent/10 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <MapPin size={20} />
              Route
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-80">
            <div className="flex items-center gap-2 text-brand-text-inverse-sec font-medium">
              <Leaf className="text-brand-vegan-light" size={20} />
              <span>Vegan friendly</span>
            </div>
            <div className="flex items-center gap-2 text-brand-text-inverse-sec font-medium">
              <span className="text-xl">🍟</span>
              <span>Huisgemaakt</span>
            </div>
            <div className="flex items-center gap-2 text-brand-text-inverse-sec font-medium">
              <Award className="text-brand-accent" size={20} />
              <span>Erkend friturist</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}

    </section>
  );
}
