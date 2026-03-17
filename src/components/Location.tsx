import { motion } from "motion/react";
import { MapPin, Phone, Clock } from "lucide-react";

export default function Location() {
  return (
    <section id="contact" className="py-24 bg-brand-bg-sec border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-brand-text mb-8">
              Kom langs
            </h2>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-card border border-brand-border flex items-center justify-center text-brand-accent flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-brand-text mb-1">Adres</h3>
                  <p className="text-brand-text-sec text-lg">Zonhoverweg 1</p>
                  <p className="text-brand-text-sec text-lg">3600 Genk</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-card border border-brand-border flex items-center justify-center text-brand-accent flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div className="w-full">
                  <h3 className="text-xl font-bold text-brand-text mb-3">Openingsuren</h3>
                  <div className="space-y-2 text-brand-text-sec text-lg">
                    <div className="flex justify-between border-b border-brand-border/50 pb-2">
                      <span>Maandag - Dinsdag</span>
                      <span className="text-brand-text-muted">Gesloten</span>
                    </div>
                    <div className="flex justify-between border-b border-brand-border/50 pb-2">
                      <span>Woensdag - Vrijdag</span>
                      <span className="text-right">11:30 – 13:30<br/>16:30 – 21:00</span>
                    </div>
                    <div className="flex justify-between border-b border-brand-border/50 pb-2">
                      <span>Zaterdag</span>
                      <span>12:00 – 21:00</span>
                    </div>
                    <div className="flex justify-between pt-1">
                      <span>Zondag</span>
                      <span className="text-brand-text-muted">Gesloten</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://maps.google.com/?q=Zonhoverweg+1,+3600+Genk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-accent text-brand-dark font-bold text-lg hover:bg-brand-accent-hover transition-all shadow-[0_0_20px_rgba(245,185,66,0.2)] hover:shadow-[0_0_30px_rgba(245,185,66,0.4)] hover:-translate-y-1"
              >
                <MapPin size={20} />
                Route
              </a>
              <a
                href="tel:+32000000000"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-transparent border-2 border-brand-accent/50 text-brand-accent font-bold text-lg hover:border-brand-accent hover:bg-brand-accent/10 transition-all hover:-translate-y-1"
              >
                <Phone size={20} />
                Bel nu
              </a>
            </div>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-[400px] lg:h-auto min-h-[500px] rounded-3xl overflow-hidden border border-brand-border relative bg-brand-card"
          >
            {/* Actual Google Maps iframe */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2512.2737256543865!2d5.4611087!3d50.9741309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c0d8b17b905a87%3A0x41046801b34c407f!2sFrituur%20Lovato&#39;s%F0%9F%8D%9F!5e0!3m2!1sen!2sbe!4v1773763343931!5m2!1sen!2sbe"
              className="absolute inset-0 w-full h-full border-0 opacity-95 hover:opacity-100 transition-opacity"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Frituur Lovato's Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
