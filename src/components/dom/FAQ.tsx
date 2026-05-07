"use client";

import { useState, type FC } from "react";

interface FAQItem {
  q: string;
  a: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    q: "Comment fonctionne la copropriété ?",
    a: "Vous achetez 25 % d'un véhicule d'exception via une société civile dédiée, aux côtés de trois copropriétaires sélectionnés. Tous les coûts sont divisés par quatre.",
  },
  {
    q: "Quel est le ticket d'entrée ?",
    a: "Il varie selon le véhicule. Pour une Porsche 911 Targa 4S à 216 000 €, comptez environ 65 000 € par copropriétaire — part véhicule, structuration, taxes et cotisation club inclus.",
  },
  {
    q: "Quels sont les frais récurrents ?",
    a: "Environ 81 €/mois par copropriétaire. Assurance omnium, taxe, entretien concessionnaire, stockage sécurisé et conciergerie inclus. Le carburant reste à votre charge.",
  },
  {
    q: "Combien de jours puis-je rouler ?",
    a: "Chaque copropriétaire dispose de 90 jours d'usage par an (365 × 25 % = 91 jours minimum), répartis via la plateforme de réservation avec un système d'équité pour les week-ends et vacances.",
  },
  {
    q: "Comment sont sélectionnés les copropriétaires ?",
    a: "KYC strict, validation financière et entretien personnel. Nous formons des cercles de quatre personnes alignées sur les valeurs et l'usage.",
  },
  {
    q: "Que se passe-t-il en cas d'accident ?",
    a: "L'assurance omnium tous risques couvre l'ensemble des sinistres. La conciergerie Nexari gère la déclaration, le remorquage et les réparations.",
  },
  {
    q: "Comment réserver le véhicule ?",
    a: "Via la plateforme dédiée, en quelques clics. Calendrier partagé en temps réel avec un système d'équité pour les week-ends et vacances.",
  },
  {
    q: "Puis-je sortir de la copropriété ?",
    a: "Vous pouvez céder votre part à un nouveau copropriétaire validé par Nexari, ou proposer un rachat selon la valeur de marché.",
  },
];

const FAQItemRow: FC<{
  item: FAQItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ item, index, isOpen, onToggle }) => {
  return (
    <div className="group">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-start gap-5 py-5 text-left transition-colors duration-300"
      >
        <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-graphite/20 text-[11px] text-graphite/50 mt-0.5 group-hover:border-red group-hover:text-red transition-colors duration-300">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex-1">
          <span className="font-heading text-sm md:text-base text-graphite group-hover:text-red transition-colors duration-300 leading-snug">
            {item.q}
          </span>
          <div
            className={`transition-all duration-500 ease-out ${
              isOpen
                ? "max-h-40 opacity-100 mt-3"
                : "max-h-0 opacity-0 mt-0"
            } overflow-hidden`}
          >
            <p className="font-body text-[13px] text-graphite/60 leading-relaxed pr-4">
              {item.a}
            </p>
          </div>
        </span>
        <span
          className={`flex-shrink-0 w-3.5 h-3.5 relative mt-1.5 transition-transform duration-500 ${
            isOpen ? "rotate-45" : ""
          }`}
          aria-hidden="true"
        >
          <span className="absolute top-1/2 left-0 right-0 h-px bg-graphite/40 -translate-y-1/2" />
          <span className="absolute left-1/2 top-0 bottom-0 w-px bg-graphite/40 -translate-x-1/2" />
        </span>
      </button>
      <span className="block h-px w-full bg-graphite/8" />
    </div>
  );
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const half = Math.ceil(FAQ_ITEMS.length / 2);
  const left = FAQ_ITEMS.slice(0, half);
  const right = FAQ_ITEMS.slice(half);

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container-luxe">
        <div className="text-center mb-14">
          <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
            FAQ
          </span>
          <h2 className="font-heading text-3xl md:text-5xl text-graphite leading-[1.25] mt-3">
            Questions fréquentes
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16">
          <div>
            {left.map((item, i) => (
              <FAQItemRow
                key={item.q}
                item={item}
                index={i}
                isOpen={openIndex === i}
                onToggle={() =>
                  setOpenIndex((cur) => (cur === i ? null : i))
                }
              />
            ))}
          </div>
          <div>
            {right.map((item, i) => {
              const realIndex = i + half;
              return (
                <FAQItemRow
                  key={item.q}
                  item={item}
                  index={realIndex}
                  isOpen={openIndex === realIndex}
                  onToggle={() =>
                    setOpenIndex((cur) =>
                      cur === realIndex ? null : realIndex
                    )
                  }
                />
              );
            })}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="font-body text-sm text-graphite/50 mb-5">
            Vous ne trouvez pas votre réponse ?
          </p>
          <a
            href="#contact"
            className="inline-block border border-graphite/20 px-8 py-3 font-body text-[10px] uppercase tracking-widest text-graphite hover:bg-red hover:text-white hover:border-red transition-all duration-300"
          >
            Nous contacter
          </a>
        </div>
      </div>
    </section>
  );
}
