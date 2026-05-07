"use client";

import { useState, useEffect, useRef } from "react";
import {
  Shield,
  Wrench,
  Lock,
  Calendar,
  Sparkles,
  ClipboardCheck,
  Phone,
  Users,
  FileText,
  type LucideIcon,
} from "lucide-react";

interface ServiceItem {
  id: number;
  label: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const services: ServiceItem[] = [
  {
    id: 1,
    label: "Assurance",
    title: "Assurance omnium complète",
    description:
      "Couverture tous risques avec valeur agréée. Quatre conducteurs nommés. Aucune surprise en cas de sinistre.",
    icon: Shield,
  },
  {
    id: 2,
    label: "Entretien",
    title: "Entretien concessionnaire",
    description:
      "Révisions et réparations effectuées exclusivement chez le constructeur. Historique préservé pour la valeur de revente.",
    icon: Wrench,
  },
  {
    id: 3,
    label: "Stockage",
    title: "Stockage sécurisé 24/7",
    description:
      "Entrepôt sous alarme, caméras et accès contrôlé. Votre véhicule est protégé jour et nuit.",
    icon: Lock,
  },
  {
    id: 4,
    label: "Réservation",
    title: "Plateforme de réservation",
    description:
      "Réservez vos jours de conduite en quelques clics. Calendrier partagé entre copropriétaires.",
    icon: Calendar,
  },
  {
    id: 5,
    label: "Nettoyage",
    title: "Nettoyage professionnel",
    description:
      "Préparation complète avant chaque prise en charge. Votre supercar vous attend impeccable.",
    icon: Sparkles,
  },
  {
    id: 6,
    label: "État des lieux",
    title: "État des lieux normé",
    description:
      "Inspection photographique systématique à chaque entrée et sortie. Transparence totale entre copropriétaires.",
    icon: ClipboardCheck,
  },
  {
    id: 7,
    label: "Conciergerie",
    title: "Conciergerie 7 jours sur 7",
    description:
      "Un interlocuteur dédié, disponible toute la semaine pour répondre à toutes vos demandes.",
    icon: Phone,
  },
  {
    id: 8,
    label: "Club",
    title: "Club exclusif Nexari",
    description:
      "Événements privés, rencontres entre copropriétaires, sorties sur circuit, dîners. Une communauté triée sur le volet.",
    icon: Users,
  },
  {
    id: 9,
    label: "Administratif",
    title: "Gestion administrative",
    description:
      "TMC, contrôle technique, taxes, assurance, paperasse — vous ne touchez jamais un seul document.",
    icon: FileText,
  },
];

export default function NexariOrbitalServices() {
  const [mounted, setMounted] = useState<boolean>(false);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [inView, setInView] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Mark as mounted after hydration — avoids SSR/CSR float precision mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-rotation — only after mount, in view, slower interval to reduce CPU
  useEffect(() => {
    if (!autoRotate || !inView || !mounted) return;
    const timer = setInterval(() => {
      setRotationAngle((prev) => (prev + 0.4) % 360);
    }, 80);
    return () => clearInterval(timer);
  }, [autoRotate, inView, mounted]);

  // IntersectionObserver — pause rotation when section is offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) setInView(e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pause rotation when tab hidden
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) setAutoRotate(false);
      else if (!activeId) setAutoRotate(true);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [activeId]);

  const handleNodeClick = (id: number) => {
    if (activeId === id) {
      setActiveId(null);
      setAutoRotate(true);
    } else {
      setActiveId(id);
      setAutoRotate(false);
      // Bring clicked node to the TOP of the orbit (-90°)
      const index = services.findIndex((s) => s.id === id);
      const targetAngle = (index / services.length) * 360;
      setRotationAngle(-90 - targetAngle);
    }
  };

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current) {
      setActiveId(null);
      setAutoRotate(true);
    }
  };

  const calculatePosition = (index: number) => {
    const angle = ((index / services.length) * 360 + rotationAngle) % 360;
    const radian = (angle * Math.PI) / 180;
    const radius = 220;
    const x = radius * Math.cos(radian);
    const y = radius * Math.sin(radian);
    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Math.max(
      0.45,
      Math.min(1, 0.45 + 0.55 * ((1 + Math.sin(radian)) / 2))
    );
    return { x, y, zIndex, opacity };
  };

  return (
    <section ref={sectionRef} id="services" className="bg-white py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-8 text-center">
        {/* Label */}
        <p className="font-body text-[11px] tracking-[0.18em] uppercase text-gray-medium font-medium mb-6">
          TOUT INCLUS
        </p>

        {/* Title */}
        <h2 className="font-heading text-[clamp(2rem,4.5vw,3.5rem)] font-bold text-graphite leading-tight mb-6">
          Vous conduisez.
          <br />
          Nous gérons tout le reste.
        </h2>

        {/* Intro */}
        <p className="font-body text-base text-gray-medium max-w-xl mx-auto leading-relaxed">
          Neuf services intégrés. Une seule mensualité.
          <br />
          Grille tarifaire publiée. Pas de frais variables.
        </p>

        {/* Orbital container — desktop only */}
        <div
          ref={containerRef}
          onClick={handleContainerClick}
          className="hidden md:flex relative w-full h-[600px] mt-20 items-center justify-center"
          style={{ perspective: "1000px" }}
        >
          {/* Centre — fades out when a service is active */}
          <div
            className={`absolute w-20 h-20 flex items-center justify-center z-10 transition-opacity duration-500 ${
              activeId !== null ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <div className="absolute w-[100px] h-[100px] rounded-full border border-red/25 animate-ping" />
            <div
              className="absolute w-[130px] h-[130px] rounded-full border border-red/15 animate-ping"
              style={{ animationDelay: "0.8s" }}
            />
            <div className="w-[60px] h-[60px] rounded-full bg-graphite flex items-center justify-center border-2 border-white shadow-[0_8px_32px_rgba(26,26,26,0.15)]">
              <span className="font-logo font-thin text-[22px] text-white tracking-wider">
                N
              </span>
            </div>
          </div>

          {/* Centered card — appears in the middle of the orbit when a service is active */}
          {activeId !== null &&
            (() => {
              const service = services.find((s) => s.id === activeId);
              if (!service) return null;
              return (
                <div className="absolute z-[400] w-[320px] bg-white border border-graphite/[0.08] shadow-[0_24px_64px_rgba(26,26,26,0.18)] p-8 text-left">
                  <p className="font-body text-[10px] tracking-[0.18em] uppercase text-red font-medium mb-2">
                    SERVICE {String(service.id).padStart(2, "0")}
                  </p>
                  <h3 className="font-heading text-xl font-bold text-graphite leading-snug mb-3">
                    {service.title}
                  </h3>
                  <p className="font-body text-sm text-gray-medium leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })()}

          {/* Orbital ring */}
          <div className="absolute w-[480px] h-[480px] rounded-full border border-graphite/[0.06]" />

          {/* Nodes — only after mount to avoid hydration mismatch on float positions */}
          {mounted && services.map((service, i) => {
            const pos = calculatePosition(i);
            const isActive = activeId === service.id;
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="absolute cursor-pointer transition-opacity duration-700"
                style={{
                  transform: `translate(${pos.x}px, ${pos.y}px)`,
                  zIndex: isActive ? 500 : pos.zIndex,
                  opacity: isActive ? 1 : pos.opacity,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleNodeClick(service.id);
                }}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-400 shadow-[0_4px_16px_rgba(26,26,26,0.06)] ${
                    isActive
                      ? "bg-red border-red text-white scale-[1.4] shadow-[0_8px_32px_rgba(139,0,0,0.25)]"
                      : "bg-white border-graphite text-graphite hover:bg-gray-near hover:border-red hover:text-red hover:scale-110"
                  }`}
                >
                  <Icon size={20} strokeWidth={1.75} />
                </div>

                <div
                  className={`absolute top-[60px] left-1/2 -translate-x-1/2 whitespace-nowrap font-body text-[11px] tracking-[0.1em] uppercase font-medium transition-all duration-300 pointer-events-none ${
                    isActive ? "text-graphite font-semibold" : "text-gray-medium"
                  }`}
                >
                  {service.label}
                </div>

                {/* Connector line from active node to centered card */}
                {isActive && (
                  <div className="absolute top-[60px] left-1/2 -translate-x-1/2 w-px h-[60px] bg-red/40" />
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile grid */}
        <div className="md:hidden grid grid-cols-2 gap-4 mt-12">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="border border-graphite/[0.08] p-5 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-white border-2 border-graphite flex items-center justify-center text-graphite mx-auto mb-3">
                  <Icon size={20} strokeWidth={1.75} />
                </div>
                <p className="font-body text-[10px] tracking-[0.18em] uppercase text-red font-medium mb-1">
                  Service {String(service.id).padStart(2, "0")}
                </p>
                <h3 className="font-heading text-sm font-bold text-graphite mb-2">
                  {service.title}
                </h3>
                <p className="font-body text-xs text-gray-medium leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <p className="hidden md:block font-body text-xs tracking-[0.1em] uppercase text-gray-medium/60 mt-8">
          Cliquez sur un service pour en savoir plus
        </p>
      </div>
    </section>
  );
}
