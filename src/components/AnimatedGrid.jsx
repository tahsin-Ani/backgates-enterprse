import { useEffect, useRef } from 'react'

/**
 * Canvas-based animated AI grid background.
 * Draws a perspective grid with animated nodes and
 * pulsing connections — Palantir/data-intelligence aesthetic.
 * Reduced motion is respected via prefers-reduced-motion.
 */
export default function AnimatedGrid() {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    // Config
    const GOLD = '186, 117, 23'
    const GOLD_BRIGHT = '212, 146, 31'
    const NODE_COUNT = 60
    const LINE_DIST = 140
    const NODE_SPEED = prefersReduced ? 0 : 0.4

    let W, H, nodes

    function resize() {
      W = canvas.width = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
      if (!nodes) initNodes()
    }

    function rand(min, max) {
      return Math.random() * (max - min) + min
    }

    function initNodes() {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: rand(0, W),
        y: rand(0, H),
        vx: rand(-NODE_SPEED, NODE_SPEED),
        vy: rand(-NODE_SPEED, NODE_SPEED),
        r: rand(1.5, 3.5),
        pulse: rand(0, Math.PI * 2),
        pulseSpeed: rand(0.01, 0.03),
        bright: Math.random() > 0.8,
      }))
    }

    // Draw grid lines (subtle background)
    function drawGrid() {
      const spacing = 60
      ctx.strokeStyle = `rgba(${GOLD}, 0.04)`
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x < W; x += spacing) {
        ctx.moveTo(x, 0)
        ctx.lineTo(x, H)
      }
      for (let y = 0; y < H; y += spacing) {
        ctx.moveTo(0, y)
        ctx.lineTo(W, y)
      }
      ctx.stroke()
    }

    function draw(ts) {
      ctx.clearRect(0, 0, W, H)

      // Background gradient
      const grad = ctx.createRadialGradient(W * 0.6, H * 0.4, 0, W * 0.6, H * 0.4, W * 0.7)
      grad.addColorStop(0, `rgba(${GOLD}, 0.06)`)
      grad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, W, H)

      drawGrid()

      // Update + draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        if (!prefersReduced) {
          n.x += n.vx
          n.y += n.vy
          n.pulse += n.pulseSpeed
          if (n.x < -20) n.x = W + 20
          if (n.x > W + 20) n.x = -20
          if (n.y < -20) n.y = H + 20
          if (n.y > H + 20) n.y = -20
        }

        // Draw connections
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]
          const dx = n.x - m.x
          const dy = n.y - m.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < LINE_DIST) {
            const alpha = (1 - dist / LINE_DIST) * 0.35
            ctx.strokeStyle = `rgba(${GOLD}, ${alpha})`
            ctx.lineWidth = 0.75
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(m.x, m.y)
            ctx.stroke()
          }
        }
      }

      // Draw nodes on top
      for (const n of nodes) {
        const pulseFactor = 0.5 + 0.5 * Math.sin(n.pulse)

        if (n.bright) {
          // Glowing node
          const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 6)
          glow.addColorStop(0, `rgba(${GOLD_BRIGHT}, ${0.6 * pulseFactor})`)
          glow.addColorStop(1, 'rgba(0,0,0,0)')
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r * 6, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.fillStyle = n.bright
          ? `rgba(${GOLD_BRIGHT}, ${0.7 + 0.3 * pulseFactor})`
          : `rgba(${GOLD}, ${0.25 + 0.2 * pulseFactor})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.bright ? n.r * 1.2 : n.r, 0, Math.PI * 2)
        ctx.fill()
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    resize()
    rafRef.current = requestAnimationFrame(draw)

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    return () => {
      cancelAnimationFrame(rafRef.current)
      ro.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        opacity: 0.85,
      }}
    />
  )
}
