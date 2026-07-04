"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "../../lib/utils";
import { useApp } from "../../context/AppContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// -------------------------------------------------------------------------
// 1. THEME-ADAPTIVE INLINE STYLES (TecLingo Neon-Brand Palette)
// -------------------------------------------------------------------------
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght=300;400;500;600;700;800;900&display=swap');

.cinematic-footer-wrapper {
  font-family: 'Plus Jakarta Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  background-color: #000000 !important;
  
  --pill-bg-1: color-mix(in oklch, var(--foreground) 3%, transparent);
  --pill-bg-2: color-mix(in oklch, var(--foreground) 1%, transparent);
  --pill-shadow: rgba(0, 0, 0, 0.9);
  --pill-highlight: rgba(132, 204, 22, 0.15);
  --pill-inset-shadow: rgba(0, 0, 0, 0.8);
  --pill-border: rgba(132, 204, 22, 0.2);
  
  --pill-bg-1-hover: rgba(132, 204, 22, 0.1);
  --pill-bg-2-hover: rgba(163, 230, 53, 0.05);
  --pill-border-hover: rgba(132, 204, 22, 0.6);
  --pill-shadow-hover: rgba(132, 204, 22, 0.15);
  --pill-highlight-hover: rgba(132, 204, 22, 0.3);
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.4; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.7; }
}

@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px rgba(132, 204, 22, 0.5)); }
  15%, 45% { transform: scale(1.2); filter: drop-shadow(0 0 10px rgba(132, 204, 22, 0.9)); }
  30% { transform: scale(1); }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 30s linear infinite;
}

.animate-footer-heartbeat {
  animation: footer-heartbeat 2.5s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

.footer-bg-grid {
  background-size: 60px 60px;
  background-image: 
    linear-gradient(to right, rgba(132, 204, 22, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(132, 204, 22, 0.03) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

.footer-aurora {
  background: radial-gradient(
    circle at 50% 50%, 
    rgba(132, 204, 22, 0.18) 0%, 
    rgba(163, 230, 53, 0.08) 40%, 
    transparent 70%
  );
}

.footer-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow: 
      0 10px 30px -10px var(--pill-shadow), 
      inset 0 1px 1px var(--pill-highlight), 
      inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow: 0 20px 40px -10px var(--pill-shadow-hover);
  color: #ffffff;
}

.footer-giant-bg-text {
  font-size: 20vw;
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.05em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(132, 204, 22, 0.06);
  background: linear-gradient(180deg, rgba(132, 204, 22, 0.08) 0%, transparent 70%);
  -webkit-background-clip: text;
  background-clip: text;
}

.footer-text-glow {
  background: linear-gradient(180deg, #ffffff 0%, #a3e635 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 30px rgba(132, 204, 22, 0.3));
}
`;

// -------------------------------------------------------------------------
// 2. MAGNETIC BUTTON PRIMITIVE
// -------------------------------------------------------------------------
export type MagneticButtonProps = React.ComponentPropsWithoutRef<any> & {
  as?: React.ElementType;
};

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.35,
            y: y * 0.35,
            rotationX: -y * 0.1,
            rotationY: x * 0.1,
            scale: 1.03,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          });
        };

        element.addEventListener("mousemove", handleMouseMove as any);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove as any);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, []);

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as any).current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) (forwardedRef as any).current = node;
        }}
        className={cn("cursor-pointer select-none outline-none", className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

// -------------------------------------------------------------------------
// 3. MAIN COMPONENT (TecLingo & Conceptos AI MX Configured)
// -------------------------------------------------------------------------
const MarqueeItem = () => (
  <div className="flex items-center space-x-12 px-6">
    <span>SPEAKING CON IA</span> <span className="text-lime-400/60">✦</span>
    <span>LIBRO DIGITAL INTEGRADO</span> <span className="text-lime-500/60">✦</span>
    <span>AUDITORÍA ACADÉMICA</span> <span className="text-lime-400/60">✦</span>
    <span>BUSINESS INTELLIGENCE</span> <span className="text-lime-500/60">✦</span>
    <span>ALINEADO A TOEFL & MCER</span> <span className="text-lime-400/60">✦</span>
  </div>
);

export function CinematicFooter() {
  const { triggerExternalTransition, setCurrentView } = useApp();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantTextRef.current,
        { y: "15vh", scale: 0.9, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 90%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 50%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      
      <div
        ref={wrapperRef}
        className="relative h-screen w-full bg-black"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        <footer className="fixed bottom-0 left-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-black text-white cinematic-footer-wrapper">
          
          {/* Ambient Light & Grid Background */}
          <div className="footer-aurora absolute left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 animate-footer-breathe rounded-[50%] blur-[100px] pointer-events-none z-0" />
          <div className="footer-bg-grid absolute inset-0 z-0 pointer-events-none" />

          {/* Giant Background Text Masking */}
          <div
            ref={giantTextRef}
            className="footer-giant-bg-text absolute -bottom-[2vh] left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none unselectable"
          >
            TECLINGO AI
          </div>

          {/* 1. Diagonal Sleek Marquee */}
          <div className="absolute top-16 left-0 w-full overflow-hidden border-y border-neutral-800/60 bg-black/40 backdrop-blur-md py-4 z-10 -rotate-1 scale-105 shadow-2xl">
            <div className="flex w-max animate-footer-scroll-marquee text-xs font-bold tracking-[0.3em] text-neutral-400 uppercase">
              <MarqueeItem />
              <MarqueeItem />
            </div>
          </div>

          {/* 2. Main Center Content */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 mt-24 w-full max-w-5xl mx-auto">
            <h2
              ref={headingRef}
              className="text-4xl md:text-7xl font-black footer-text-glow tracking-tighter mb-10 text-center uppercase"
            >
              ¿Listo para transformar tu institución?
            </h2>

            <div ref={linksRef} className="flex flex-col items-center gap-6 w-full">
              {/* Environment Live Testing Links */}
              <div id="action-buttons-section" className="flex flex-wrap justify-center gap-4 w-full scroll-mt-28">
                <MagneticButton 
                  as="button" 
                  onClick={() => triggerExternalTransition("https://teclingoingles-v4.vercel.app/", "CONECTANDO NÚCLEO IA (VERSIÓN LIGHT)...")} 
                  className="footer-glass-pill px-8 py-4 rounded-full text-white font-bold text-sm md:text-base flex items-center gap-3 group"
                >
                  <span className="w-2 h-2 rounded-full bg-lime-500 animate-pulse" />
                  Probar Versión Light
                </MagneticButton>
                
                <MagneticButton 
                  as="button" 
                  onClick={() => triggerExternalTransition("https://teclingo-ingles-v4-full.vercel.app/", "SINTONIZANDO NÚCLEO IA (VERSIÓN FULL)...")} 
                  className="footer-glass-pill px-8 py-4 rounded-full text-white font-bold text-sm md:text-base flex items-center gap-3 group border-lime-500/40"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Explorar Versión Full (Demo)
                </MagneticButton>

                <MagneticButton 
                  as="button" 
                  onClick={() => {
                    setCurrentView('ai-tools');
                  }}
                  className="footer-glass-pill px-8 py-4 rounded-full text-[#A8D301] hover:text-white font-bold text-sm md:text-base flex items-center gap-3 group border-[#A8D301]/40 shadow-[0_0_15px_rgba(168,211,1,0.15)] hover:shadow-[0_0_25px_rgba(168,211,1,0.3)] transition-all"
                >
                  <span className="text-sm font-bold">Probar Herramientas IA</span>
                  <span className="text-xs transition-transform group-hover:translate-x-1">➔</span>
                </MagneticButton>
              </div>

              {/* Institutional Contact Pill Info */}
              <div className="flex flex-wrap justify-center gap-3 md:gap-6 w-full mt-4 text-center">
                <div className="footer-glass-pill px-6 py-2.5 rounded-full text-neutral-400 font-medium text-xs md:text-sm cursor-default">
                  Coordinador General: <span className="text-white font-semibold">Rod Hernandez</span>
                </div>
                <a
                  href="https://wa.me/5218332892730"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-glass-pill px-6 py-2.5 rounded-full text-neutral-400 hover:text-white font-medium text-xs md:text-sm cursor-pointer transition-all hover:border-[#A8D301]/50 hover:shadow-[0_0_12px_rgba(168,211,1,0.15)] flex items-center gap-1 group"
                >
                  <span>Teléfono:</span>
                  <span className="text-white font-bold group-hover:text-[#A8D301] transition-colors">833-289-2730</span>
                </a>
                <a
                  href="mailto:conceptosaimx@gmail.com"
                  className="footer-glass-pill px-6 py-2.5 rounded-full text-neutral-400 hover:text-white font-medium text-xs md:text-sm cursor-pointer transition-all hover:border-[#A8D301]/50 hover:shadow-[0_0_12px_rgba(168,211,1,0.15)] flex items-center gap-1 group"
                >
                  <span>Email:</span>
                  <span className="text-white font-bold group-hover:text-[#A8D301] transition-colors">conceptosaimx@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* 3. Bottom Bar / Credits (Conceptos AI MX Injected) */}
          <div className="relative z-20 w-full pb-8 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Copyright */}
            <div className="text-neutral-500 text-[10px] md:text-xs font-semibold tracking-widest uppercase order-2 md:order-1">
              © 2026 TecLingoInglés.com. Todos los derechos reservados.
            </div>

            {/* "Conceptos AI MX" Authorized Corporate Badge */}
            <div className="footer-glass-pill px-6 py-3 rounded-full flex items-center gap-2 order-1 md:order-2 cursor-default border-neutral-800">
              <span className="text-neutral-400 text-[10px] md:text-xs font-bold uppercase tracking-widest">Desarrollado por</span>
              <span className="text-white font-black text-xs md:text-sm tracking-wide ml-1">Conceptos AI MX</span>
              <span className="animate-footer-heartbeat text-xs text-lime-400 font-bold ml-1">◆</span>
            </div>

            {/* Smooth Scroll To Top Arrow */}
            <MagneticButton
              as="button"
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full footer-glass-pill flex items-center justify-center text-neutral-400 hover:text-white group order-3"
            >
              <svg className="w-5 h-5 transform group-hover:-translate-y-1.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
              </svg>
            </MagneticButton>

          </div>
        </footer>
      </div>
    </>
  );
}
