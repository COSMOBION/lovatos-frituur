import { Link } from "react-router-dom";
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-dark pt-24 pb-12 border-t border-brand-dark-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <img src="/logo.png" alt="Frituur Lovato's" className="h-16 w-auto" />
            </Link>
            <p className="text-brand-text-inverse-sec mb-6 leading-relaxed">
              De beste frieten in Genk. 100% plantaardig gebakken, met een uniek vegan aanbod en huisgemaakte klassiekers.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-dark-sec flex items-center justify-center text-brand-text-inverse-sec hover:text-brand-accent hover:bg-brand-dark transition-colors border border-brand-dark-border">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-dark-sec flex items-center justify-center text-brand-text-inverse-sec hover:text-brand-accent hover:bg-brand-dark transition-colors border border-brand-dark-border">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-bold text-brand-text-inverse mb-6">Snel naar</h4>
            <ul className="space-y-4">
              <li>
                <Link to="/menu" className="text-brand-text-inverse-sec hover:text-brand-accent transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <a href="#contact" className="text-brand-text-inverse-sec hover:text-brand-accent transition-colors">
                  Contact & Locatie
                </a>
              </li>
              <li>
                <Link to="/menu" className="text-brand-text-inverse-sec hover:text-brand-accent transition-colors">
                  Vegan Aanbod
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-brand-text-inverse mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-brand-text-inverse-sec">
                <MapPin size={20} className="text-brand-accent flex-shrink-0 mt-1" />
                <span>Zonhoverweg 1<br />3600 Genk</span>
              </li>
              <li className="flex items-center gap-3 text-brand-text-inverse-sec">
                <Phone size={20} className="text-brand-accent flex-shrink-0" />
                <a href="tel:+32000000000" className="hover:text-brand-accent transition-colors">000 00 00 00</a>
              </li>
              <li className="flex items-center gap-3 text-brand-text-inverse-sec">
                <Mail size={20} className="text-brand-accent flex-shrink-0" />
                <a href="mailto:info@lovatos.be" className="hover:text-brand-accent transition-colors">info@lovatos.be</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-bold text-brand-text-inverse mb-6">Openingsuren</h4>
            <ul className="space-y-2 text-brand-text-inverse-sec">
              <li className="flex justify-between">
                <span>Ma - Di</span>
                <span className="text-brand-text-inverse-muted">Gesloten</span>
              </li>
              <li className="flex justify-between">
                <span>Wo - Vr</span>
                <span className="text-right">11:30 – 13:30<br/>16:30 – 21:00</span>
              </li>
              <li className="flex justify-between">
                <span>Zaterdag</span>
                <span>12:00 – 21:00</span>
              </li>
              <li className="flex justify-between">
                <span>Zondag</span>
                <span className="text-brand-text-inverse-muted">Gesloten</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-brand-dark-border/50 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-brand-text-inverse-muted">
          <p>© {new Date().getFullYear()} Frituur Lovato's. Alle rechten voorbehouden.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-text-inverse-sec transition-colors">Privacybeleid</a>
            <a href="#" className="hover:text-brand-text-inverse-sec transition-colors">Cookiebeleid</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
