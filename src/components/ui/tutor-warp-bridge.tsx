'use client'

import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, Sparkles, MessageSquare, BookOpen, Terminal, Zap, Compass } from "lucide-react"

interface WarpDriveCanvasProps {
  isAccelerating: boolean;
  onComplete: () => void;
}

// --- EFFECT: CHROMATIC WARP DRIVE TUNNEL ---
export function WarpDriveCanvas({ isAccelerating, onComplete }: WarpDriveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800)
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500)

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return
      width = canvas.width = canvas.parentElement.clientWidth
      height = canvas.height = canvas.parentElement.clientHeight
    }
    window.addEventListener("resize", handleResize)

    // Cosmic star/chromatic speed lines setup
    const starCount = 150
    const stars: Array<{
      x: number;
      y: number;
      z: number;
      color: string;
      size: number;
    }> = []

    const colors = [
      "rgba(132, 204, 22, 0.85)", // Lime green
      "rgba(16, 185, 129, 0.75)", // Emerald
      "rgba(6, 182, 212, 0.75)",  // Cyan
      "rgba(255, 255, 255, 0.9)"  // White
    ]

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: (Math.random() - 0.5) * 1000,
        y: (Math.random() - 0.5) * 1000,
        z: Math.random() * 1000,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 1 + Math.random() * 2
      })
    }

    let speed = 2
    let maxSpeed = 45
    let startTime = Date.now()

    const animate = () => {
      // Create a trails effect using high-alpha background overlay
      ctx.fillStyle = `rgba(0, 0, 0, ${isAccelerating ? "0.18" : "0.08"})`
      ctx.fillRect(0, 0, width, height)

      if (isAccelerating) {
        speed += 0.45
        if (speed > maxSpeed) {
          onComplete()
          return
        }
      }

      stars.forEach((s) => {
        // Translate star relative to observer
        s.z -= speed
        if (s.z <= 0) {
          s.z = 1000
          s.x = (Math.random() - 0.5) * 1000
          s.y = (Math.random() - 0.5) * 1000
        }

        // Project 3D coordinates to 2D screen coordinate space
        const k = 128.0 / s.z
        const px = s.x * k + width / 2
        const py = s.y * k + height / 2

        // If coordinates are inside screen bounds
        if (px >= 0 && px <= width && py >= 0 && py <= height) {
          // Calculate line trails based on velocity projection
          const trailLength = isAccelerating ? speed * 1.5 : 2
          const prevK = 128.0 / (s.z + trailLength)
          const ppx = s.x * prevK + width / 2
          const ppy = s.y * prevK + height / 2

          ctx.beginPath()
          ctx.moveTo(px, py)
          ctx.lineTo(ppx, ppy)
          ctx.strokeStyle = s.color
          ctx.lineWidth = s.size * (isAccelerating ? 1.4 : 1.0)
          ctx.shadowBlur = isAccelerating ? 10 : 3
          ctx.shadowColor = s.color
          ctx.stroke()
        }
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", handleResize)
    }
  }, [isAccelerating, onComplete])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 pointer-events-none rounded-2xl" />
}

interface TutorWarpBridgeProps {
  onWarpComplete: () => void;
  title?: string;
  description?: string;
  badge?: string;
}

export function TutorWarpBridge({ 
  onWarpComplete, 
  title = "Sincronización de Tutoría", 
  description = "Calibrando canal neuronal cuántico de aprendizaje. Tu entorno interactivo está siendo modelado en tiempo real sin interferencias cognitivas.",
  badge = "PROTOCOLO DE TELEMETRÍA DE INMERSIÓN" 
}: TutorWarpBridgeProps) {
  const [isAccelerating, setIsAccelerating] = useState(false)

  const triggerWarp = () => {
    setIsAccelerating(true)
  }

  return (
    <div className="relative w-full h-[520px] bg-black border-2 border-brand-lime/15 rounded-3xl overflow-hidden flex flex-col items-center justify-center text-center p-8 select-none shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
      {/* Absolute space elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(132,204,22,0.02)_0%,transparent_70%)] z-0" />
      <WarpDriveCanvas isAccelerating={isAccelerating} onComplete={onWarpComplete} />

      <AnimatePresence mode="wait">
        {!isAccelerating ? (
          <motion.div
            key="interface-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(12px)", transition: { duration: 0.5 } }}
            className="relative z-10 flex flex-col items-center max-w-lg px-4"
          >
            {/* Hologram Ring */}
            <div className="w-16 h-16 rounded-full bg-brand-lime/10 border-2 border-brand-lime/30 flex items-center justify-center text-brand-lime mb-6 relative group">
              <Compass className="w-7 h-7 z-10 animate-spin" style={{ animationDuration: "10s" }} />
              <div className="absolute inset-0 rounded-full bg-brand-lime/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <span className="text-[10px] font-mono tracking-[0.2em] text-brand-lime uppercase font-black mb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-ping" />
              {badge}
            </span>

            <h3 className="text-3xl font-black text-white uppercase tracking-tight">
              {title}
            </h3>

            <p className="text-xs text-zinc-400 mt-3 mb-8 leading-relaxed font-mono max-w-sm">
              {description}
            </p>

            {/* Premium trigger buttons */}
            <button
              onClick={triggerWarp}
              className="relative px-8 py-4 bg-transparent border-2 border-[#84cc16]/40 text-[#84cc16] font-mono text-xs font-black uppercase tracking-widest rounded-xl hover:bg-[#84cc16]/10 hover:border-[#84cc16] transition-all overflow-hidden group shadow-[0_0_30px_rgba(132,204,22,0.15)] cursor-pointer"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-brand-lime/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 flex items-center gap-2">
                ACELERAR CONEXIÓN <Sparkles className="w-4 h-4 animate-pulse" />
              </span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="telemetry-log"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 font-mono text-xs text-brand-lime tracking-[0.25em] uppercase flex flex-col items-center gap-3 animate-pulse"
          >
            <div className="w-12 h-12 rounded-full border-2 border-brand-lime border-t-transparent animate-spin mb-3" />
            <div className="font-black text-sm">INICIANDO ENLACE DE TUTORÍA 3D</div>
            <div className="text-[9px] text-zinc-500 font-mono flex items-center gap-1.5 mt-1">
              <Terminal className="w-3.5 h-3.5" />
              <span>CORE_SYNAPSE_ACCELERATING_WARP_FACTOR_OK</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
