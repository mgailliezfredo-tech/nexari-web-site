"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const V1_FRAMES = 90;
const V2_FRAMES = 90;
const TOTAL_FRAMES = V1_FRAMES + V2_FRAMES;

function getFramePath(index: number): string {
  if (index < V1_FRAMES) {
    return `/frames/v1/frame_${String(index + 1).padStart(4, "0")}.jpg`;
  }
  const v2Index = index - V1_FRAMES;
  return `/frames/v2/frame_${String(v2Index + 1).padStart(4, "0")}.jpg`;
}

export default function ScrollVideoHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loadedCount++;
        setProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        if (loadedCount === TOTAL_FRAMES) {
          framesRef.current = images;
          setLoaded(true);
        }
      };
      images[i] = img;
    }
  }, []);

  function drawFrame(frameIndex: number) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = framesRef.current[frameIndex];
    if (!canvas || !ctx || !img) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    const scale = Math.max(cw / iw, ch / ih);
    const sw = cw / scale;
    const sh = ch / scale;
    const sx = (iw - sw) / 2;
    const sy = (ih - sh) / 2;

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
  }

  useEffect(() => {
    if (!loaded) return;

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    function sizeCanvas() {
      const dpr = window.devicePixelRatio || 1;
      canvas!.width = window.innerWidth * dpr;
      canvas!.height = window.innerHeight * dpr;
      canvas!.style.width = window.innerWidth + "px";
      canvas!.style.height = window.innerHeight + "px";
    }

    sizeCanvas();
    drawFrame(0);

    const overlays = section.querySelectorAll<HTMLDivElement>("[data-overlay]");

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      pin: canvas,
      scrub: 0.3,
      onUpdate: (self) => {
        const frameIndex = Math.min(
          Math.floor(self.progress * TOTAL_FRAMES),
          TOTAL_FRAMES - 1
        );
        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex;
          requestAnimationFrame(() => drawFrame(frameIndex));
        }
      },
    });

    // Overlay animations
    overlays.forEach((el, i) => {
      const fadeIn = parseFloat(el.dataset.fadein || "0");
      const holdStart = parseFloat(el.dataset.holdstart || "0");
      const holdEnd = parseFloat(el.dataset.holdend || "0");
      const fadeOut = parseFloat(el.dataset.fadeout || "1");

      if (i === 0) {
        // Hero: visible from start, fades out
        gsap.set(el, { opacity: 1, y: 0 });
        gsap.to(el, {
          opacity: 0, y: -20,
          scrollTrigger: {
            trigger: section,
            start: `top+=${holdEnd * 100}% top`,
            end: `top+=${fadeOut * 100}% top`,
            scrub: true,
          },
        });
      } else {
        // Fade in
        gsap.fromTo(el, { opacity: 0, y: 40 }, {
          opacity: 1, y: 0, ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: `top+=${fadeIn * 100}% top`,
            end: `top+=${holdStart * 100}% top`,
            scrub: true,
          },
        });
        // Fade out
        gsap.to(el, {
          opacity: 0, y: -20, ease: "power2.in",
          scrollTrigger: {
            trigger: section,
            start: `top+=${holdEnd * 100}% top`,
            end: `top+=${fadeOut * 100}% top`,
            scrub: true,
          },
        });
      }
    });

    // Hide all fixed overlays + dim when scrolled past the section
    const dimEl = document.getElementById("scroll-video-dim");
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onLeave: () => {
        overlays.forEach((el) => gsap.set(el, { opacity: 0 }));
        if (dimEl) dimEl.style.display = "none";
      },
      onEnterBack: () => {
        if (dimEl) dimEl.style.display = "block";
      },
    });

    const handleResize = () => {
      sizeCanvas();
      drawFrame(currentFrameRef.current);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      st.kill();
      window.removeEventListener("resize", handleResize);
    };
  }, [loaded]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black"
      style={{ height: "600vh" }}
    >
      {/* Loading */}
      {!loaded && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center gap-4">
          <p className="font-logo font-thin text-3xl tracking-[0.35em] text-white">
            NEXARI
          </p>
          <div className="w-48 h-px bg-white/20 overflow-hidden">
            <div
              className="h-full bg-red transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="font-body text-xs text-white/40">{progress}%</p>
        </div>
      )}

      {/* Canvas */}
      <canvas ref={canvasRef} className="block will-change-transform" />

      {/* Permanent dark overlay for text readability */}
      <div id="scroll-video-dim" className="fixed top-0 left-0 w-full h-screen bg-black/25 z-[8] pointer-events-none" style={{ display: loaded ? "block" : "none" }} />

      {/* OVERLAY 1 — NEXARI hero (visible immediately) */}
      <div
        data-overlay
        data-holdend="0.08"
        data-fadeout="0.14"
        className="fixed top-0 left-0 w-full h-screen flex flex-col items-center justify-center text-center px-6 z-10 pointer-events-none"
      >
        <p className="font-logo font-thin text-6xl md:text-8xl lg:text-9xl tracking-[0.35em] text-white drop-shadow-[0_4px_40px_rgba(0,0,0,0.6)]">
          NEXARI
        </p>
        <p className="font-body text-lg md:text-2xl text-white/90 mt-5 tracking-wide drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)]">
          Copropriété automobile.
        </p>
        <div className="mt-14 flex flex-col items-center gap-3">
          <span className="font-body text-[10px] uppercase tracking-widest text-white/60">
            Découvrir
          </span>
          <span className="block w-px h-10 bg-white/30" />
        </div>
      </div>

      {/* OVERLAY 2 — Section 1: Copropriété (on the Ferrari drift frame) */}
      <div
        data-overlay
        data-fadein="0.30"
        data-holdstart="0.36"
        data-holdend="0.46"
        data-fadeout="0.52"
        className="fixed top-0 left-0 w-full h-screen flex items-center justify-center z-10 pointer-events-none"
      >
        <div className="text-center px-6 max-w-3xl">
          <span className="font-body text-xs uppercase tracking-widest text-red font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
            Copropriété
          </span>
          <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white leading-[1.3] mt-3 drop-shadow-[0_4px_30px_rgba(0,0,0,0.7)]">
            Quatre propriétaires.<br />Un véhicule.
          </h2>
          <p className="font-body text-sm md:text-base text-white/85 leading-relaxed mt-5 max-w-md mx-auto drop-shadow-[0_2px_15px_rgba(0,0,0,0.6)]">
            Tous les frais divisés par quatre. Vous accédez au luxe
            sans en porter la charge.
          </p>
        </div>
      </div>

      {/* OVERLAY 3 dim — subtle dark filter for readability */}
      <div
        data-overlay
        data-fadein="0.60"
        data-holdstart="0.66"
        data-holdend="0.86"
        data-fadeout="0.92"
        className="fixed top-0 left-0 w-full h-screen bg-black/30 z-[9] pointer-events-none"
      />

      {/* OVERLAY 3 — Section 2: Circuit (on the GT3 RS frame) */}
      <div
        data-overlay
        data-fadein="0.64"
        data-holdstart="0.70"
        data-holdend="0.82"
        data-fadeout="0.90"
        className="fixed top-0 left-0 w-full h-screen flex items-center justify-center z-10 pointer-events-none"
      >
        <div className="max-w-3xl text-center px-6">
          <span className="font-body text-xs uppercase tracking-widest text-red font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
            Route & Circuit
          </span>
          <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white leading-[1.3] mt-4 drop-shadow-[0_4px_30px_rgba(0,0,0,0.7)]">
            Du quotidien<br />à la piste.
          </h2>
          <p className="font-body text-base md:text-lg text-white/90 leading-relaxed mt-6 max-w-xl mx-auto drop-shadow-[0_2px_15px_rgba(0,0,0,0.6)]">
            Deux formules de copropriété. Route : votre supercar assurée,
            entretenue, prête pour chaque escapade. Circuit : votre GT
            homologuée piste, partagée à quatre, logistique gérée par Nexari.
            Vous choisissez le terrain, nous gérons le reste.
          </p>
        </div>
      </div>
    </section>
  );
}
