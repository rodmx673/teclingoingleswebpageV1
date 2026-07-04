'use client'

import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ShieldCheck, Sparkles, Compass, HelpCircle, Terminal, Cpu, Info } from "lucide-react"

// --- ULTRA-DETAILED COSMIC VORTEX CANVAS ---
export function CosmicWarpCanvas({ isWarping, onWarpComplete }: { isWarping: boolean; onWarpComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600)
    let height = (canvas.height = canvas.parentElement?.clientHeight || 450)

    // Handle resizing
    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return
      width = canvas.width = canvas.parentElement.clientWidth
      height = canvas.height = canvas.parentElement.clientHeight
    }
    window.addEventListener("resize", handleResize)

    // Particle Structure setup
    const numParticles = 120
    const particles: Array<{
      x: number; y: number; r: number; angle: number; speed: number; baseSpeed: number; color: string
    }> = []

    for (let i = 0; i < numParticles; i++) {
      const angle = Math.random() * Math.PI * 2
      const r = Math.random() * (Math.min(width, height) / 2.5)
      particles.push({
        x: width / 2 + Math.cos(angle) * r,
        y: height / 2 + Math.sin(angle) * r,
        r: r,
        angle: angle,
        baseSpeed: 0.2 + Math.random() * 0.4,
        speed: 0.2 + Math.random() * 0.4,
        color: Math.random() > 0.4 ? "rgba(132, 204, 22, 0.6)" : "rgba(5, 150, 105, 0.5)"
      })
    }

    let warpFactor = 1
    const maxWarp = 18

    const animate = () => {
      ctx.fillStyle = `rgba(0, 0, 0, ${isWarping ? "0.15" : "0.08"})`
      ctx.fillRect(0, 0, width, height)

      if (isWarping) {
        warpFactor += 0.3
        if (warpFactor > maxWarp) {
          onWarpComplete()
          return
        }
      }

      particles.forEach((p) => {
        // Spiral orbital translation paths
        p.angle += (p.speed * 0.01) / (p.r * 0.01 + 1)
        if (isWarping) {
          p.r += p.baseSpeed * warpFactor * 1.5
        } else {
          p.r += Math.sin(Date.now() * 0.001 + p.angle) * 0.05 // Subtle idle drifting
        }

        p.x = width / 2 + Math.cos(p.angle) * p.r
        p.y = height / 2 + Math.sin(p.angle) * p.r

        // Draw particle trail points
        ctx.beginPath()
        ctx.arc(p.x, p.y, isWarping ? 1.5 * (warpFactor * 0.2) : 1, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.shadowBlur = isWarping ? warpFactor * 2 : 4
        ctx.shadowColor = "#84cc16"
        ctx.fill()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", handleResize)
    }
  }, [isWarping, onWarpComplete])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 pointer-events-none rounded-xl" />
}

// --- MAIN PORTAL BRIDGE COMPONENT ---
export function SafeZonePortalBridge({ onEnterSafeZone }: { onEnterSafeZone: () => void }) {
  const [isWarping, setIsWarping] = useState(false)

  const handleTrigger = () => {
    setIsWarping(true)
  }

  return (
    <div className="relative w-full h-[520px] bg-black border border-neutral-900 rounded-2xl overflow-hidden flex flex-col items-center justify-center text-center p-6 select-none shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
      {/* Immersive Background Space Matrix */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,150,105,0.03)_0%,transparent_70%)] z-0" />
      <CosmicWarpCanvas isWarping={isWarping} onWarpComplete={onEnterSafeZone} />

      <AnimatePresence mode="wait">
        {!isWarping ? (
          <motion.div 
            key="portal-ui"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(8px)" }}
            transition={{ duration: 0.4 }}
            className="relative z-10 flex flex-col items-center max-w-lg px-4"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 relative group">
              <ShieldCheck className="w-8 h-8 z-10 animate-pulse" />
              <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <span className="text-[10px] font-mono tracking-widest text-emerald-500 uppercase font-black mb-1.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              PROTOCOLO DE INMERSIÓN CONFIABLE
            </span>
            <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
              SafeZone Chat
            </h3>
            <p className="text-xs text-neutral-400 mt-3 mb-8 leading-relaxed font-mono max-w-md">
              Práctica conversacional interactiva libre de juicios con una IA emocional adaptable. Tu búnker seguro de confianza lingüística donde equivocarse es parte del entrenamiento.
            </p>

            {/* HIGH FIDELITY CLICK TRIGGER */}
            <button
              onClick={handleTrigger}
              className="relative px-8 py-4 bg-transparent border-2 border-[#84cc16]/40 text-[#84cc16] font-mono text-xs font-black uppercase tracking-widest rounded-xl hover:bg-[#84cc16]/10 hover:border-[#84cc16] transition-all overflow-hidden group shadow-[0_0_25px_rgba(132,204,22,0.15)] cursor-pointer"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-500/10 to-lime-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 flex items-center gap-2">
                Ingresar al Chat <Sparkles className="w-4 h-4 animate-pulse" />
              </span>
            </button>
          </motion.div>
        ) : (
          <motion.div 
            key="warp-ui"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 font-mono text-xs text-[#84cc16] tracking-widest uppercase animate-pulse flex flex-col items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full border-2 border-brand-lime border-t-transparent animate-spin mb-2" />
            <span>LINKING NEURAL SYNAPSE...</span>
            <span className="text-[9px] text-zinc-500">ESTABLECIENDO CABINA SEGURA LIBRE DE JUICIOS</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
