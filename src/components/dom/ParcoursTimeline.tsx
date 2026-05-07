"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(ScrollTrigger, useGSAP, MotionPathPlugin);

interface Step {
  num: string;
  title: string;
  body: string;
}

const STEPS: Step[] = [
  {
    num: "01",
    title: "Découvrir",
    body: "Un échange intime pour comprendre vos envies et présenter la copropriété Nexari.",
  },
  {
    num: "02",
    title: "Choisir",
    body: "Vous sélectionnez le véhicule, le programme, et la part qui vous correspond.",
  },
  {
    num: "03",
    title: "Rejoindre",
    body: "Vous validez votre place. Contrat clair, frais transparents, accès immédiat.",
  },
  {
    num: "04",
    title: "Conduire",
    body: "Vous réservez en un clic. Le véhicule vous attend, prêt à partir.",
  },
];

// Drift-style SVG path — snakes left to right with curves
const DRIFT_PATH = "M 0,260 C 80,120 160,120 240,260 C 320,400 400,400 480,260 C 560,120 640,120 720,260 C 800,400 880,400 960,260";

function DriftCar({ rotation }: { rotation: number }) {
  return (
    <g transform={`rotate(${rotation})`}>
      {/* Car body */}
      <rect x="-16" y="-7" width="32" height="14" rx="4" fill="#8B0000" />
      {/* Cabin */}
      <rect x="-6" y="-10" width="16" height="6" rx="2" fill="#1A1A1A" />
      {/* Windows */}
      <rect x="-4" y="-9" width="5" height="4" rx="1" fill="#a8d8ff" opacity="0.7" />
      <rect x="3" y="-9" width="5" height="4" rx="1" fill="#a8d8ff" opacity="0.7" />
      {/* Headlights */}
      <circle cx="14" cy="-3" r="1.5" fill="#fff8c4" />
      <circle cx="14" cy="3" r="1.5" fill="#fff8c4" />
      {/* Taillights */}
      <circle cx="-14" cy="-3" r="1.5" fill="#ff3333" />
      <circle cx="-14" cy="3" r="1.5" fill="#ff3333" />
    </g>
  );
}

export default function ParcoursTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const smokeRef = useRef<SVGGElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handle = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handle);
    return () => window.removeEventListener("resize", handle);
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const car = carRef.current;
      if (!section || !car || isMobile) return;

      const stepEls = section.querySelectorAll<HTMLDivElement>("[data-step]");
      gsap.set(stepEls, { opacity: 0.15, y: 20 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=2400",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Car follows the drift path
      tl.to(
        car,
        {
          motionPath: {
            path: "#drift-path",
            align: "#drift-path",
            autoRotate: true,
            alignOrigin: [0.5, 0.5],
          },
          ease: "none",
          duration: 1,
        },
        0
      );

      // Steps appear at curve checkpoints
      stepEls.forEach((el, i) => {
        const t = (i + 0.3) / STEPS.length;
        tl.to(
          el,
          { opacity: 1, y: 0, ease: "power2.out", duration: 0.08 },
          t
        );
      });

      // Draw the path progressively
      const path = section.querySelector("#drift-path") as SVGPathElement;
      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        tl.to(path, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
      }
    },
    { scope: sectionRef, dependencies: [isMobile] }
  );

  // Step positions along the curve (alternating top/bottom)
  // Place text in the wave crests (top) and troughs (bottom)
  const stepPositions = [
    { x: "5%", y: "10px" },
    { x: "28%", y: "310px" },
    { x: "53%", y: "10px" },
    { x: "78%", y: "310px" },
  ];

  return (
    <section
      ref={sectionRef}
      id="parcours"
      className="relative bg-graphite text-white overflow-hidden"
    >
      <div className="h-screen flex flex-col justify-center pt-16">
        <div className="container-luxe w-full">
          {/* Header */}
          <div className="mb-6">
            <span className="font-body text-xs uppercase tracking-widest text-red font-medium">
              Le parcours
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-white leading-[1.2] max-w-2xl mt-3">
              Quatre étapes. Aucune friction.
            </h2>
          </div>

          {/* Drift track + steps */}
          <div className="relative" style={{ height: isMobile ? "auto" : "480px" }}>
            {/* SVG drift path */}
            {!isMobile && (
              <svg
                ref={svgRef}
                viewBox="0 0 960 520"
                className="absolute inset-0 w-full h-full"
                preserveAspectRatio="none"
                fill="none"
              >
                {/* Track shadow */}
                <path
                  d={DRIFT_PATH}
                  stroke="white"
                  strokeOpacity="0.06"
                  strokeWidth="40"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Animated path */}
                <path
                  id="drift-path"
                  d={DRIFT_PATH}
                  stroke="#8B0000"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Drift smoke particles (decorative) */}
                <g ref={smokeRef} opacity="0.15">
                  <circle cx="240" cy="200" r="8" fill="white" />
                  <circle cx="480" cy="200" r="6" fill="white" />
                  <circle cx="720" cy="200" r="10" fill="white" />
                </g>
                {/* Car */}
                <g ref={carRef}>
                  <DriftCar rotation={0} />
                </g>
                {/* Step markers on path */}
                {[0.125, 0.375, 0.625, 0.875].map((t, i) => {
                  // Approximate positions on the curve
                  const cx = t * 960;
                  const cy = i % 2 === 0 ? 120 : 280;
                  return (
                    <circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r="6"
                      fill="#8B0000"
                      opacity="0.5"
                    />
                  );
                })}
              </svg>
            )}

            {/* Step cards — alternating top/bottom on desktop, stacked on mobile */}
            <div className={`relative z-10 ${isMobile ? "grid grid-cols-2 gap-8" : ""}`}>
              {STEPS.map((step, i) => {
                const pos = stepPositions[i];
                return (
                  <div
                    key={step.num}
                    data-step
                    className={`will-change-[opacity,transform] ${
                      isMobile
                        ? ""
                        : "absolute w-[200px]"
                    }`}
                    style={
                      isMobile
                        ? {}
                        : {
                            left: pos.x,
                            top: pos.y,
                          }
                    }
                  >
                    <span className="font-heading text-3xl md:text-4xl text-red leading-none">
                      {step.num}
                    </span>
                    <h3 className="font-heading text-lg md:text-xl text-white mt-2 mb-2">
                      {step.title}
                    </h3>
                    <p className="font-body text-xs md:text-sm text-white/75 leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="hidden md:block font-body text-[10px] uppercase tracking-widest text-white/20 mt-8">
            Scrollez pour suivre le parcours
          </p>
        </div>
      </div>
    </section>
  );
}
