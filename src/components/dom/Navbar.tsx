"use client";

import { useEffect, useState, useRef, type FC } from "react";
import Image from "next/image";

const FLEET_VEHICLES = [
  { href: "/flotte/porsche-911-targa-4s", brand: "Porsche", model: "911 Targa 4S" },
  { href: "/flotte/porsche-911-turbo-s", brand: "Porsche", model: "911 Turbo S" },
  { href: "/flotte/aston-martin-vantage", brand: "Aston Martin", model: "Vantage" },
  { href: "/flotte/ferrari-812-superfast", brand: "Ferrari", model: "812 Superfast" },
  { href: "/flotte/lamborghini-revuelto", brand: "Lamborghini", model: "Revuelto" },
  { href: "/flotte/porsche-911-gt3-rs", brand: "Porsche", model: "911 GT3 RS" },
  { href: "/flotte/porsche-718-cayman-gt4-rs", brand: "Porsche", model: "718 Cayman GT4 RS" },
];

const DISCOVER_PAGES = [
  { href: "/copropriete", label: "La copropriété", description: "Le modèle Nexari expliqué" },
  { href: "/circuit", label: "Nexari Circuit", description: "Copropriété GT pour la piste" },
  { href: "/securite", label: "Confiance & sérénité", description: "KYC, vérifications, garanties" },
];

const LINKS: Array<{ href: string; label: string }> = [
  { href: "/journal", label: "Journal" },
  { href: "#contact", label: "Contact" },
];

const Navbar: FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [fleetOpen, setFleetOpen] = useState(false);
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [mobileFleetOpen, setMobileFleetOpen] = useState(false);
  const [mobileDiscoverOpen, setMobileDiscoverOpen] = useState(false);
  const [onDarkPage, setOnDarkPage] = useState(false);
  const fleetRef = useRef<HTMLDivElement>(null);
  const discoverRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const discoverTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [isHomepage, setIsHomepage] = useState(false);

  useEffect(() => {
    setOnDarkPage(window.location.pathname.startsWith("/flotte/"));
    setIsHomepage(window.location.pathname === "/");
  }, []);

  useEffect(() => {
    const isHome = window.location.pathname === "/";
    const threshold = isHome ? window.innerHeight * 6 : 24;
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleFleetEnter = () => {
    clearTimeout(timeoutRef.current);
    setFleetOpen(true);
  };

  const handleFleetLeave = () => {
    timeoutRef.current = setTimeout(() => setFleetOpen(false), 200);
  };

  const handleDiscoverEnter = () => {
    clearTimeout(discoverTimeoutRef.current);
    setDiscoverOpen(true);
  };

  const handleDiscoverLeave = () => {
    discoverTimeoutRef.current = setTimeout(() => setDiscoverOpen(false), 200);
  };

  const invertText = (onDarkPage || isHomepage) && !scrolled && !open;
  const linkColor = invertText
    ? "text-white hover:text-red"
    : "text-graphite hover:text-red";
  const burgerColor = invertText ? "bg-white" : "bg-graphite";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-white/90 backdrop-blur-xl border-b border-graphite/10"
          : "bg-transparent"
      }`}
    >
      <div className="container-luxe flex items-center justify-between h-20">
        <a
          href="/"
          className="inline-flex items-center"
          aria-label="Nexari — accueil"
        >
          <Image
            src="/logo-nexari.svg"
            alt="Nexari"
            width={120}
            height={20}
            priority
            className={`transition-all duration-300 ${
              onDarkPage && !scrolled && !open ? "[filter:brightness(0)_invert(1)]" : ""
            }`}
          />
        </a>

        <nav className="hidden md:flex items-center gap-6" aria-label="Principale">
          {/* Copropriété dropdown */}
          <div
            ref={discoverRef}
            className="relative"
            onMouseEnter={handleDiscoverEnter}
            onMouseLeave={handleDiscoverLeave}
          >
            <a
              href="/copropriete"
              className={`font-body text-xs uppercase tracking-widest ${linkColor} transition-colors duration-300 inline-flex items-center gap-1`}
            >
              Copropriété
              <svg
                className={`w-3 h-3 transition-transform duration-300 ${discoverOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>

            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 transition-all duration-300 ${
                discoverOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="bg-white border border-graphite/10 shadow-xl min-w-[260px]">
                {DISCOVER_PAGES.map((page) => (
                  <a
                    key={page.href}
                    href={page.href}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-gray-near transition-colors duration-200 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red/40 group-hover:bg-red transition-colors" />
                    <span>
                      <span className="block font-heading text-sm text-graphite">
                        {page.label}
                      </span>
                      <span className="block font-body text-[10px] text-graphite/40">
                        {page.description}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Flotte dropdown */}
          <div
            ref={fleetRef}
            className="relative"
            onMouseEnter={handleFleetEnter}
            onMouseLeave={handleFleetLeave}
          >
            <a
              href="/flotte"
              className={`font-body text-xs uppercase tracking-widest ${linkColor} transition-colors duration-300 inline-flex items-center gap-1`}
            >
              Flotte
              <svg
                className={`w-3 h-3 transition-transform duration-300 ${fleetOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>

            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 transition-all duration-300 ${
                fleetOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="bg-white border border-graphite/10 shadow-xl min-w-[260px]">
                <div className="px-5 pt-4 pb-2">
                  <p className="font-body text-[9px] uppercase tracking-widest text-graphite/40">
                    La flotte
                  </p>
                </div>
                {FLEET_VEHICLES.map((v) => (
                  <a
                    key={v.href}
                    href={v.href}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-gray-near transition-colors duration-200 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red/40 group-hover:bg-red transition-colors" />
                    <span>
                      <span className="block font-body text-[10px] uppercase tracking-widest text-graphite/50">
                        {v.brand}
                      </span>
                      <span className="block font-heading text-sm text-graphite">
                        {v.model}
                      </span>
                    </span>
                  </a>
                ))}
                <div className="border-t border-graphite/8 px-5 py-3">
                  <a
                    href="/flotte"
                    className="font-body text-[10px] uppercase tracking-widest text-graphite/40 hover:text-red transition-colors"
                  >
                    Voir toute la flotte →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-body text-xs uppercase tracking-widest ${linkColor} transition-colors duration-300`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="/espace"
            className={`font-body text-xs uppercase tracking-widest ${linkColor} transition-colors duration-300 border border-current px-4 py-2`}
          >
            Espace membre
          </a>
          <a
            href="https://calendly.com/marc_g/new-meeting" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center bg-red text-white font-body text-xs uppercase tracking-widest px-6 py-3 hover:bg-graphite transition-colors duration-300"
          >
            Devenir copropriétaire
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5"
        >
          <span
            className={`block h-px w-7 ${burgerColor} transition-transform duration-300 ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-7 ${burgerColor} transition-opacity duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-px w-7 ${burgerColor} transition-transform duration-300 ${
              open ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 top-20 bg-white transition-all duration-500 overflow-y-auto ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav
          className="flex flex-col items-start gap-6 px-8 pt-12"
          aria-label="Mobile"
        >
          {/* Mobile copropriété accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileDiscoverOpen((v) => !v)}
              className="font-heading text-4xl text-graphite hover:text-red transition-colors flex items-center gap-3"
            >
              Copropriété
              <svg
                className={`w-5 h-5 transition-transform duration-300 ${mobileDiscoverOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              className={`overflow-hidden transition-all duration-500 ${
                mobileDiscoverOpen ? "max-h-40 opacity-100 mt-4" : "max-h-0 opacity-0"
              }`}
            >
              <div className="flex flex-col gap-3 pl-4 border-l-2 border-red/30">
                {DISCOVER_PAGES.map((page) => (
                  <a
                    key={page.href}
                    href={page.href}
                    onClick={() => setOpen(false)}
                    className="group"
                  >
                    <span className="block font-heading text-xl text-graphite group-hover:text-red transition-colors">
                      {page.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile fleet accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileFleetOpen((v) => !v)}
              className="font-heading text-4xl text-graphite hover:text-red transition-colors flex items-center gap-3"
            >
              Flotte
              <svg
                className={`w-5 h-5 transition-transform duration-300 ${mobileFleetOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              className={`overflow-hidden transition-all duration-500 ${
                mobileFleetOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
              }`}
            >
              <div className="flex flex-col gap-3 pl-4 border-l-2 border-red/30">
                {FLEET_VEHICLES.map((v) => (
                  <a
                    key={v.href}
                    href={v.href}
                    onClick={() => setOpen(false)}
                    className="group"
                  >
                    <span className="block font-body text-[10px] uppercase tracking-widest text-graphite/40">
                      {v.brand}
                    </span>
                    <span className="block font-heading text-xl text-graphite group-hover:text-red transition-colors">
                      {v.model}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <a
            href="/journal"
            onClick={() => setOpen(false)}
            className="font-heading text-4xl text-graphite hover:text-red transition-colors"
          >
            Journal
          </a>
          <a
            href="https://calendly.com/marc_g/new-meeting" target="_blank" rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="font-heading text-4xl text-graphite hover:text-red transition-colors"
          >
            Contact
          </a>
          <a
            href="https://calendly.com/marc_g/new-meeting" target="_blank" rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex items-center bg-red text-white font-body text-xs uppercase tracking-widest px-8 py-4"
          >
            Devenir copropriétaire
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
