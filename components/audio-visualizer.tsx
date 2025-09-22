"use client"

import { useEffect, useRef, useState } from "react"

export function AudioVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const [isActive, setIsActive] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Visualizer animation
    const bars = 64
    const barWidth = canvas.offsetWidth / bars
    let animationTime = 0

    const animate = () => {
      if (!isActive) return

      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)

      // Create animated bars that simulate audio visualization
      for (let i = 0; i < bars; i++) {
        // Generate pseudo-random heights that change over time
        const frequency = (i + 1) * 0.1
        const amplitude = Math.sin(animationTime * 0.01 + frequency) * 0.5 + 0.5
        const height = amplitude * (canvas.offsetHeight * 0.8) * (Math.random() * 0.3 + 0.7)

        // Create gradient colors
        const hue = ((i * 360) / bars + animationTime * 0.5) % 360
        const gradient = ctx.createLinearGradient(0, canvas.offsetHeight, 0, canvas.offsetHeight - height)
        gradient.addColorStop(0, `hsla(${hue}, 70%, 60%, 0.8)`)
        gradient.addColorStop(1, `hsla(${hue + 30}, 70%, 70%, 0.4)`)

        ctx.fillStyle = gradient
        ctx.fillRect(i * barWidth + barWidth * 0.1, canvas.offsetHeight - height, barWidth * 0.8, height)
      }

      animationTime += 1
      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isActive])

  return (
    <div className="relative w-full h-full bg-gradient-to-r from-card/20 to-muted/20 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" style={{ width: "100%", height: "100%" }} />

      {/* Overlay effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/10 to-transparent pointer-events-none" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full pixel-dance"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
