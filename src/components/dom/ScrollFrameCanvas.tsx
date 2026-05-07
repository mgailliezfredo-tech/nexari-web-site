"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ScrollFrameCanvasProps {
  folder: string;
  framesCount: number;
  sectionId: string;
  pinHeight?: string;
  children?: ReactNode;
}

type IdleCallback = (cb: () => void) => void;

const idle: IdleCallback =
  typeof window !== "undefined" &&
  typeof (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
    .requestIdleCallback === "function"
    ? (cb) => {
        (
          window as unknown as { requestIdleCallback: (cb: () => void) => number }
        ).requestIdleCallback(cb);
      }
    : (cb) => {
        setTimeout(cb, 1);
      };

function pad4(n: number): string {
  return n.toString().padStart(4, "0");
}

export default function ScrollFrameCanvas({
  folder,
  framesCount,
  sectionId,
  pinHeight = "200vh",
  children,
}: ScrollFrameCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameStateRef = useRef<{ index: number }>({ index: 0 });

  // Resize canvas to match container, then redraw current frame
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = canvas.clientWidth || window.innerWidth;
    const cssH = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    drawFrame(frameStateRef.current.index);
  };

  // Preload images + force draw on first load
  useEffect(() => {
    const images: HTMLImageElement[] = new Array(framesCount);
    let cancelled = false;

    const loadOne = (i: number) => {
      const img = new Image();
      img.onload = () => {
        if (cancelled) return;
        // Always redraw the current target frame in case this image just arrived
        if (i === frameStateRef.current.index || i === 0) {
          drawFrame(frameStateRef.current.index);
        }
      };
      img.src = `${folder}/${pad4(i + 1)}.jpg`;
      images[i] = img;
    };

    imagesRef.current = images;

    // Priority: first 10 frames
    const priority = Math.min(10, framesCount);
    for (let i = 0; i < priority; i++) loadOne(i);

    // Rest in idle
    idle(() => {
      if (cancelled) return;
      for (let i = priority; i < framesCount; i++) loadOne(i);
    });

    // Initial resize + draw attempt
    resizeCanvas();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [folder, framesCount]);

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    frameStateRef.current.index = index;
    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  };

  useGSAP(
    () => {
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const obj = { frame: 0 };
      const lastFrame = framesCount - 1;

      const onResize = () => resizeCanvas();
      window.addEventListener("resize", onResize);
      // Force one resize after layout settles
      requestAnimationFrame(() => resizeCanvas());

      if (reduced) {
        drawFrame(0);
        return () => window.removeEventListener("resize", onResize);
      }

      const trigger = ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          const target = Math.round(self.progress * lastFrame);
          if (target !== obj.frame) {
            obj.frame = target;
            drawFrame(target);
          }
          // Fade overlay
          const overlay = overlayRef.current;
          if (overlay) {
            const p = self.progress;
            const opacity = p < 0.5 ? 1 - p * 1.4 : Math.max(0, 1 - p * 1.6);
            overlay.style.opacity = opacity.toFixed(3);
          }
        },
      });

      return () => {
        window.removeEventListener("resize", onResize);
        trigger.kill();
      };
    },
    { scope: wrapperRef, dependencies: [framesCount] }
  );

  return (
    <section
      id={sectionId}
      ref={wrapperRef}
      style={{ minHeight: pinHeight }}
      className="relative bg-white"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden bg-white"
      >
        <canvas
          ref={canvasRef}
          className="scroll-frame-canvas object-cover"
        />
        {children ? (
          <div ref={overlayRef} className="scroll-frame-overlay">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
