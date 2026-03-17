import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "../utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-brand-dark shadow-lg shadow-black/20 py-4"
            : "bg-brand-dark/80 backdrop-blur-md py-6",
          mobileMenuOpen && "bg-transparent backdrop-blur-none shadow-none"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 z-50" onClick={() => setMobileMenuOpen(false)}>
            <img src="/logo.png" alt="Frituur Lovato's" className="h-12 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/menu"
              className="text-brand-text-inverse-sec hover:text-brand-accent transition-colors font-medium"
            >
              Menu
            </Link>
            <a
              href="#contact"
              className="text-brand-text-inverse-sec hover:text-brand-accent transition-colors font-medium"
            >
              Contact
            </a>
            <Link
              to="/menu"
              className="bg-brand-accent text-brand-dark px-6 py-2.5 rounded-full font-semibold hover:bg-brand-accent-hover transition-all shadow-[0_0_15px_rgba(245,185,66,0.3)] hover:shadow-[0_0_20px_rgba(245,185,66,0.5)]"
            >
              Bekijk Menu
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden z-50 text-brand-text-inverse p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <div
        className={cn(
          "fixed inset-0 bg-brand-dark/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-opacity duration-300 md:hidden z-40",
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <Link
          to="/menu"
          className="text-2xl font-medium text-brand-text-inverse hover:text-brand-accent"
          onClick={() => setMobileMenuOpen(false)}
        >
          Menu
        </Link>
        <a
          href="#contact"
          className="text-2xl font-medium text-brand-text-inverse hover:text-brand-accent"
          onClick={() => setMobileMenuOpen(false)}
        >
          Contact
        </a>
        <Link
          to="/menu"
          className="bg-brand-accent text-brand-dark px-8 py-3 rounded-full font-semibold text-lg mt-4"
          onClick={() => setMobileMenuOpen(false)}
        >
          Bekijk Menu
        </Link>
      </div>
    </>
  );
}
