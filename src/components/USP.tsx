import { motion } from "motion/react";
import { Leaf, Carrot, ChefHat, Clock } from "lucide-react";

const usps = [
  {
    icon: <Leaf className="w-8 h-8 text-brand-vegan-light" />,
    title: "Plantaardig gebakken",
    text: "Onze frieten worden gebakken in 100% plantaardige olie voor de beste smaak en kwaliteit.",
  },
  {
    icon: <Carrot className="w-8 h-8 text-brand-accent" />,
    title: "Uniek vegan aanbod",
    text: "Van snacks tot stoofvlees – alles is ook volledig vegan beschikbaar.",
  },
  {
    icon: <ChefHat className="w-8 h-8 text-brand-accent-hover" />,
    title: "Huisgemaakte gerechten",
    text: "Goulash, stoofvlees en onze sauzen worden vers bereid in eigen keuken.",
  },
  {
    icon: <Clock className="w-8 h-8 text-brand-accent-deep" />,
    title: "Snel & lokaal",
    text: "Geen lange wachttijden, gewoon snel genieten van de beste frieten in Genk.",
  },
];

export default function USP() {
  return (
    <section className="py-24 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-brand-text">Waarom Lovato's?</h2>
          <p className="text-brand-text-sec text-lg max-w-2xl mx-auto">
            Wij combineren de klassieke Belgische frituur met moderne, bewuste keuzes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {usps.map((usp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-brand-card hover:bg-brand-card-hover border border-brand-border-accent rounded-2xl p-8 transition-colors group"
            >
              <div className="bg-brand-bg w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
                {usp.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-brand-text">{usp.title}</h3>
              <p className="text-brand-text-sec leading-relaxed">{usp.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
