"use client";

import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("nexari-cookies");
    if (!consent) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem("nexari-cookies", "accepted");
    setVisible(false);
  }

  function refuse() {
    localStorage.setItem("nexari-cookies", "refused");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-[60] p-4 md:p-6">
      <div className="max-w-3xl mx-auto bg-graphite border border-white/10 p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-2xl">
        <p className="font-body text-sm text-white/70 flex-1">
          Ce site utilise des cookies pour améliorer votre expérience.
          En continuant, vous acceptez notre{" "}
          <a href="/confidentialite" className="text-white underline hover:text-red transition-colors">
            politique de confidentialité
          </a>.
        </p>
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={refuse}
            className="font-body text-xs uppercase tracking-widest text-white/50 border border-white/20 px-5 py-2 hover:text-white hover:border-white/40 transition-colors"
          >
            Refuser
          </button>
          <button
            onClick={accept}
            className="font-body text-xs uppercase tracking-widest text-white bg-red px-5 py-2 hover:bg-red/90 transition-colors"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
