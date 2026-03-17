import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Search, ArrowLeft, Leaf, Star, Phone, ChevronLeft, ChevronRight } from "lucide-react";
import { useMenuData, MenuItem } from "../hooks/useMenuData";
import { cn } from "../utils";

const CATEGORIES = [
  "Frietjes",
  "Snacks",
  "Burgers",
  "Broodjes",
  "Vegan",
  "Sauzen"
];

export default function MenuPage() {
  const { items, loading, error } = useMenuData();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Frietjes");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Group items by category
  const groupedItems = useMemo(() => {
    const groups: Record<string, MenuItem[]> = {};
    CATEGORIES.forEach(cat => groups[cat] = []);
    
    items.forEach(item => {
      if (groups[item.category]) {
        groups[item.category].push(item);
      } else {
        // If category not in our predefined list, add it to "Overig" or similar
        if (!groups["Overig"]) groups["Overig"] = [];
        groups["Overig"].push(item);
      }
    });
    return groups;
  }, [items]);

  const featuredItems = useMemo(() => {
    return items.filter(item => item.popular).slice(0, 6);
  }, [items]);

  const veganItems = useMemo(() => {
    return items.filter(item => item.vegan);
  }, [items]);

  // Handle scroll spy for categories
  useEffect(() => {
    const handleScroll = () => {
      const sections = CATEGORIES.map(cat => document.getElementById(`category-${cat}`));
      
      let currentCategory = activeCategory;
      for (const section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            currentCategory = section.id.replace("category-", "");
            break;
          }
        }
      }
      
      if (currentCategory !== activeCategory) {
        setActiveCategory(currentCategory);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeCategory]);

  const scrollToCategory = (category: string) => {
    setActiveCategory(category);
    const element = document.getElementById(`category-${category}`);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-bg flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-center p-6 text-center">
        <p className="text-brand-text-sec mb-4">{error}</p>
        <Link to="/" className="text-brand-accent hover:underline">Terug naar home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-brand-dark/90 backdrop-blur-md border-b border-brand-dark-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4 mb-4">
            <Link to="/" className="p-2 -ml-2 text-brand-text-inverse-sec hover:text-brand-text-inverse transition-colors">
              <ArrowLeft size={24} />
            </Link>
            <h1 className="text-xl font-bold text-brand-text-inverse flex-1 text-center">Ons Menu</h1>
            <div className="w-10"></div> {/* Spacer to center the title */}
          </div>
          
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-inverse-muted" size={20} />
            <input
              type="text"
              placeholder="Zoek je favoriete snack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-dark-sec border border-brand-dark-border rounded-full py-3 pl-12 pr-4 text-brand-text-inverse placeholder-brand-text-inverse-muted focus:outline-none focus:border-brand-accent transition-colors"
            />
          </div>
        </div>

        {/* Category Navigation */}
        <div className="overflow-x-auto hide-scrollbar border-t border-brand-dark-border/50">
          <div className="flex px-4 py-3 gap-2 max-w-7xl mx-auto">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => scrollToCategory(category)}
                className={cn(
                  "whitespace-nowrap px-5 py-2 rounded-full font-medium text-sm transition-all",
                  activeCategory === category
                    ? "bg-brand-accent text-brand-dark shadow-[0_0_15px_rgba(245,185,66,0.3)]"
                    : "bg-brand-dark-sec text-brand-text-inverse-sec hover:text-brand-text-inverse border border-brand-dark-border"
                )}
              >
                {category === "Vegan" ? "Vegan 🌱" : category}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Featured Items */}
        {!searchQuery && featuredItems.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-brand-text flex items-center gap-2">
                <Star className="text-brand-accent" fill="currentColor" />
                Aanraders
              </h2>
              <div className="hidden md:flex gap-2">
                <button 
                  onClick={() => {
                    if (scrollContainerRef.current) {
                      scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
                    }
                  }}
                  className="w-10 h-10 rounded-full bg-brand-bg-sec border border-brand-border flex items-center justify-center text-brand-text hover:bg-brand-accent hover:text-brand-dark transition-colors shadow-sm"
                  aria-label="Vorige"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={() => {
                    if (scrollContainerRef.current) {
                      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
                    }
                  }}
                  className="w-10 h-10 rounded-full bg-brand-bg-sec border border-brand-border flex items-center justify-center text-brand-text hover:bg-brand-accent hover:text-brand-dark transition-colors shadow-sm"
                  aria-label="Volgende"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
            <div 
              ref={scrollContainerRef}
              className="flex overflow-x-auto hide-scrollbar gap-4 pb-4 -mx-4 px-4 snap-x"
            >
              {featuredItems.map(item => (
                <ItemCard key={`featured-${item.id}`} item={item} featured />
              ))}
            </div>
          </section>
        )}

        {/* Vegan Highlight Section */}
        {!searchQuery && veganItems.length > 0 && (
          <section id="category-Vegan" className="mb-12 bg-brand-vegan/10 border border-brand-vegan/20 rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-vegan/20 rounded-full blur-[80px] pointer-events-none"></div>
            <h2 className="text-2xl font-bold text-brand-text mb-2 flex items-center gap-2 relative z-10">
              <Leaf className="text-brand-vegan-light" fill="currentColor" />
              100% Vegan keuzes 🌱
            </h2>
            <p className="text-brand-text-sec mb-6 relative z-10">
              Ontdek ons uitgebreide plantaardige assortiment.
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 relative z-10">
              {veganItems.slice(0, 6).map(item => (
                <ItemCard key={`vegan-${item.id}`} item={item} layout="list" />
              ))}
            </div>
            <div className="mt-6 text-center relative z-10">
              <button 
                onClick={() => scrollToCategory("Vegan")}
                className="text-brand-vegan-light font-medium hover:underline"
              >
                Bekijk alle vegan opties →
              </button>
            </div>
          </section>
        )}

        {/* Menu Categories */}
        <div className="space-y-12">
          {CATEGORIES.map(category => {
            let categoryItems = groupedItems[category] || [];
            
            if (searchQuery) {
              categoryItems = categoryItems.filter(item => 
                item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.description.toLowerCase().includes(searchQuery.toLowerCase())
              );
            }

            if (categoryItems.length === 0) return null;

            return (
              <section key={category} id={`category-${category}`} className="scroll-mt-36">
                <h2 className="text-2xl font-bold text-brand-text mb-6 pb-2 border-b border-brand-border">
                  {category}
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  {categoryItems.map(item => (
                    <ItemCard key={item.id} item={item} layout="list" />
                  ))}
                </div>
              </section>
            );
          })}

          {/* Empty State for Search */}
          {searchQuery && !CATEGORIES.some(cat => 
            (groupedItems[cat] || []).some(item => 
              item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              item.description.toLowerCase().includes(searchQuery.toLowerCase())
            )
          ) && (
            <div className="text-center py-12">
              <p className="text-brand-text-sec text-lg">Geen items gevonden voor "{searchQuery}"</p>
            </div>
          )}
        </div>
      </main>

      {/* Sticky Bottom Bar (Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-brand-bg via-brand-bg/95 to-transparent pointer-events-none z-40">
        <div className="max-w-md mx-auto pointer-events-auto">
          <a href="tel:+32000000000" className="w-full bg-brand-accent text-brand-dark font-bold text-lg py-4 rounded-full shadow-[0_0_30px_rgba(245,185,66,0.3)] hover:bg-brand-accent-hover transition-colors flex items-center justify-center gap-2">
            <Phone size={20} />
            Bestel Nu
          </a>
        </div>
      </div>
    </div>
  );
}

const ItemCard: React.FC<{ item: MenuItem, featured?: boolean, layout?: 'card' | 'list' }> = ({ item, featured = false, layout = 'card' }) => {
  if (layout === 'list') {
    return (
      <motion.div
        whileHover={{ scale: 1.01 }}
        className="bg-brand-card border border-brand-border rounded-2xl p-4 transition-colors group flex items-center justify-between gap-4"
      >
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-brand-text transition-colors truncate mb-1">
            {item.name}
          </h3>
          
          {item.description && (
            <p className="text-brand-text-sec text-sm mb-3 line-clamp-2">
              {item.description}
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            {item.vegan && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-brand-vegan/20 text-brand-vegan-light text-xs font-medium">
                <Leaf size={12} /> Vegan
              </span>
            )}
            {!item.vegan && item.vegetarian && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-brand-vegan/10 text-brand-vegan-light text-xs font-medium border border-brand-vegan/20">
                Vegetarisch
              </span>
            )}
            {item.popular && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-brand-accent/20 text-brand-accent-deep text-xs font-medium">
                <Star size={12} fill="currentColor" /> Populair
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col items-end justify-center self-stretch flex-shrink-0">
          <span className="font-bold text-brand-text whitespace-nowrap bg-brand-bg px-3 py-1.5 rounded-lg text-sm border border-brand-border">
            {formatPrice(item.price_min, item.price_max)}
          </span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={cn(
        "bg-brand-card border border-brand-border rounded-2xl p-4 transition-colors group flex flex-col justify-between",
        featured ? "min-w-[280px] snap-center" : "h-full"
      )}
    >
      <div>
        <div className="flex justify-between items-start gap-4 mb-2">
          <h3 className="text-lg font-bold text-brand-text transition-colors">
            {item.name}
          </h3>
          <span className="font-medium text-brand-text whitespace-nowrap bg-brand-bg px-2 py-1 rounded-lg text-sm border border-brand-border">
            {formatPrice(item.price_min, item.price_max)}
          </span>
        </div>
        
        {item.description && (
          <p className="text-brand-text-sec text-sm mb-4 line-clamp-2">
            {item.description}
          </p>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {item.vegan && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-brand-vegan/20 text-brand-vegan-light text-xs font-medium">
              <Leaf size={12} /> Vegan
            </span>
          )}
          {!item.vegan && item.vegetarian && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-brand-vegan/10 text-brand-vegan-light text-xs font-medium border border-brand-vegan/20">
              Vegetarisch
            </span>
          )}
          {item.popular && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-brand-accent/20 text-brand-accent-deep text-xs font-medium">
              <Star size={12} fill="currentColor" /> Populair
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function formatPrice(min: number, max: number) {
  if (min === 0 && max === 0) return "";
  if (min === max || max === 0) return `€${min.toFixed(2).replace('.', ',')}`;
  return `€${min.toFixed(2).replace('.', ',')} - €${max.toFixed(2).replace('.', ',')}`;
}
