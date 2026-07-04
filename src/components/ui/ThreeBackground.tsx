'use client';

import React, { useEffect, useRef } from 'react';

export function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Responsive window resizing
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Track mouse coordinates for interactive parallax
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse to range [-1, 1]
      mouseRef.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Particle structure
    interface Particle {
      x: number; // 3D coordinates
      y: number;
      z: number;
      color: string;
      size: number;
    }

    const particleCount = 200;
    const particles: Particle[] = [];

    // Colors matching TecLingo's dark engineering neon branding
    const colors = [
      'rgba(168, 211, 1, 0.75)',  // Brand Lime (#A8D301)
      'rgba(40, 225, 1, 0.65)',   // Brand Green (#28E101)
      'rgba(6, 182, 212, 0.75)',  // Cyan (#06b6d4)
      'rgba(59, 130, 246, 0.65)',  // Neon Blue (#3b82f6)
    ];

    // Generate spherical orbital structure for neural system
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      // Radius of the sphere (fit nicely in standard screens)
      const radius = 220 + Math.random() * 280;

      particles.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 1 + Math.random() * 2,
      });
    }

    // Parameters for 3D rotation and camera depth
    const cameraDistance = 800;
    const fovScale = 700;
    let angleY = 0.001; // Base slow rotation rate
    let angleX = 0.0006;

    // Main animation loop
    const render = () => {
      // Clear with solid ultra-dark engineering void color to serve as the global background
      ctx.fillStyle = '#05060b';
      ctx.fillRect(0, 0, width, height);

      // Smooth mouse damping (lerp)
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      // Center of the screen
      const cx = width / 2;
      const cy = height / 2;

      // Parallax shifts
      const parallaxX = mouse.x * 65;
      const parallaxY = mouse.y * 65;

      // Rotations around Y and X axis based on time
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Temporary array to store projected 2D coordinates and depth
      const projected: Array<{
        sx: number;
        sy: number;
        sz: number;
        color: string;
        size: number;
        depth: number;
      }> = [];

      // Project each 3D point to 2D
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // 3D Rotation on Y-Axis
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.x * sinY + p.z * cosY;

        // 3D Rotation on X-Axis
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;

        // Write back slightly rotated coordinates for continuous spin
        p.x = x1;
        p.y = y2;
        p.z = z2;

        // 3D Projection scale
        const scale = fovScale / (cameraDistance + z2);
        const sx = cx + x1 * scale + parallaxX;
        const sy = cy + y2 * scale + parallaxY;

        // Depth sorting metrics (normalized range [0, 1])
        const depth = (z2 + 500) / 1000;

        projected.push({
          sx,
          sy,
          sz: z2,
          color: p.color,
          size: p.size * scale,
          depth,
        });
      }

      // Draw constellation lines between close nodes
      const maxDistance = 110;
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        // Only draw lines if within a certain screen boundary and depth
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];

          const dx = p1.sx - p2.sx;
          const dy = p1.sy - p2.sy;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            // Compute opacity based on distance and depth
            const opacity = (1 - dist / maxDistance) * 0.15;
            
            // Draw connecting filament
            ctx.beginPath();
            ctx.strokeStyle = p1.color.replace(/[^,]+(?=\))/, `${opacity}`);
            ctx.lineWidth = 0.5;
            ctx.moveTo(p1.sx, p1.sy);
            ctx.lineTo(p2.sx, p2.sy);
            ctx.stroke();
          }
        }
      }

      // Draw particle nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];

        // Skip rendering if way off-screen
        if (p.sx < -50 || p.sx > width + 50 || p.sy < -50 || p.sy > height + 50) {
          continue;
        }

        // Nearer particles are brighter and bigger
        const opacity = Math.max(0.15, 1 - p.depth);
        
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(0.5, p.size), 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace(/[^,]+(?=\))/, `${opacity}`);
        
        // Add subtle neon glow to major nodes
        if (p.size > 2.2) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color;
        } else {
          ctx.shadowBlur = 0;
        }
        
        ctx.fill();
      }

      // Reset shadow for next frame
      ctx.shadowBlur = 0;

      // Schedule next frame
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Cleanup events on unmount
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      id="neural-orbit-canvas"
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10 pointer-events-none"
    />
  );
}

export default ThreeBackground;
