"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const PorscheTargaViewer = dynamic(() => import("./PorscheTargaViewer"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[55vh] md:h-[70vh] flex items-center justify-center text-graphite/40 text-xs uppercase tracking-widest">
      Chargement du modèle 3D…
    </div>
  ),
});

export default function PorscheTargaViewerClient() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!ref.current || mounted) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mounted]);

  return (
    <div ref={ref} className="w-full h-[55vh] md:h-[70vh]">
      {mounted ? (
        <PorscheTargaViewer />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-graphite/40 text-xs uppercase tracking-widest">
          Modèle 3D · prêt à charger
        </div>
      )}
    </div>
  );
}
