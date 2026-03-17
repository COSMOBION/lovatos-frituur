import { CreditCard, Banknote, Smartphone } from "lucide-react";

export default function PaymentMethods() {
  return (
    <section className="py-12 bg-brand-bg border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-brand-text-muted text-sm font-medium uppercase tracking-widest mb-6">
          Veilig en makkelijk betalen
        </p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-3 text-brand-text-sec font-medium">
            <CreditCard size={28} />
            <span className="text-lg">Bancontact</span>
          </div>
          <div className="flex items-center gap-3 text-brand-text-sec font-medium">
            <Smartphone size={28} />
            <span className="text-lg">Payconiq</span>
          </div>
          <div className="flex items-center gap-3 text-brand-text-sec font-medium">
            <Banknote size={28} />
            <span className="text-lg">Maaltijdcheques</span>
          </div>
        </div>
      </div>
    </section>
  );
}
