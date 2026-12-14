'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { useTheme } from './theme-provider'

import { projects } from '@/lib/data'
import { openProject } from './project-navigation'

const shapes = ['Trefoil', 'Iris', 'Cinquefoil', 'Wave field', 'Double helix']
const tau = Math.PI * 2

// Sweep a circle along a knot, using the tangent to orient each ring.
function geometry(index: number, small: boolean) {
  const turns = index === 2 ? 5 : 3
  const rows = small ? 300 : 460
  const columns = small ? 36 : 54
  const points = new Float32Array(rows * columns * 3)
  const tube = index === 2 ? 0.51 : 0.7
  let offset = 0
  for (let i = 0; i < rows; i++) {
    const u = (tau * i) / rows
    if (index === 1 || index >= 3) {
      for (let j = 0; j < columns; j++) {
        const v = j / (columns - 1)
        if (index === 1) {
          const r = 0.88 + v * 2.55
          const angle = u + v * 0.9
          points[offset++] = r * Math.cos(angle)
          points[offset++] = r * Math.sin(angle)
          points[offset++] = Math.sin(u * 27) * 0.22 + Math.sin(v * 9) * 0.56
        } else if (index === 3) {
          const x = (i / rows - 0.5) * 5.2,
            y = (v - 0.5) * 4.9
          points[offset++] = x
          points[offset++] = y
          points[offset++] = Math.sin(3 * x + y) * 0.56 + Math.cos(2 * y - x) * 0.65
        } else {
          const angle = u * 1.8 + (j % 2) * Math.PI
          const radius = 0.78 + 0.38 * Math.cos(v * tau)
          points[offset++] = (u - Math.PI) * 1.01
          points[offset++] = radius * Math.cos(angle)
          points[offset++] = radius * Math.sin(angle) + 0.35 * Math.sin(v * tau)
        }
      }
      continue
    }
    const a = turns * u
    const b = 2 * u + 0.34
    const radius = 1.95 + Math.cos(a)
    const dr = -turns * Math.sin(a)
    const dx = dr * Math.cos(b) - 2 * radius * Math.sin(b)
    const dy = dr * Math.sin(b) + 2 * radius * Math.cos(b)
    const dz = turns * Math.cos(a) * 1.14
    const length = Math.hypot(dx, dy)
    const norm = Math.hypot(length, dz)
    for (let j = 0; j < columns; j++) {
      const v = (tau * j) / columns + u * 2
      const s = tube * Math.sin(v),
        c = tube * Math.cos(v)
      points[offset++] = radius * Math.cos(b) + (-dy * c - ((dx * dz) / norm) * s) / length
      points[offset++] = radius * Math.sin(b) + (dx * c - ((dy * dz) / norm) * s) / length
      points[offset++] = 1.14 * Math.sin(a) + (length / norm) * s
    }
  }
  return points
}

export default function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [shape, setShape] = useState(0)
  const [paused, setPaused] = useState(true)
  const { theme } = useTheme()
  const rotation = useRef({ x: -0.38, y: 0.22, z: -0.6 })

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setPaused(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext('2d')
    if (!ctx) return
    let small = el.clientWidth < 460
    let points = geometry(shape, small)
    const angles = rotation.current
    const light = theme === 'light'
    const palette = Array.from({ length: 64 }, (_, i) => {
      const f = i / 63
      return `hsla(${[245, 186, 290, 38, 210][shape] - f * 54},100%,${light ? 30 + f * 14 : 54 + f * 25}%,${0.24 + 0.72 * f})`
    })
    let frame = 0,
      visible = false
    let drag: { x: number; y: number } | null = null
    function draw() {
      if (!ctx) return
      const size = el.width
      ctx.clearRect(0, 0, size, size)
      const cx = Math.cos(angles.x),
        sx = Math.sin(angles.x)
      const cy = Math.cos(angles.y),
        sy = Math.sin(angles.y)
      const cz = Math.cos(angles.z),
        sz = Math.sin(angles.z)
      ctx.globalCompositeOperation = light ? 'source-over' : 'lighter'
      for (let i = 0; i < points.length; i += 3) {
        const x = points[i],
          y = points[i + 1],
          z = points[i + 2]
        const yy = y * cx - z * sx,
          zz = y * sx + z * cx
        const xx = x * cy + zz * sy,
          depth = zz * cy - x * sy
        const scale = size / (7.8 - depth * 0.32)
        const tone = Math.max(0, Math.min(63, Math.floor(30 + depth * 13)))
        const pixel = size * (small ? 0.0046 : 0.0031) * (0.65 + tone * 0.012)
        ctx.fillStyle = palette[tone]
        ctx.fillRect(
          size / 2 + (xx * cz - yy * sz) * scale,
          size / 2 + (xx * sz + yy * cz) * scale,
          pixel,
          pixel
        )
      }
    }
    function sync() {
      el.style.animationPlayState =
        visible && !document.hidden && !paused && !drag ? 'running' : 'paused'
    }
    function redraw() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const resize = new ResizeObserver(() => {
      if (small !== el.clientWidth < 460) {
        small = el.clientWidth < 460
        points = geometry(shape, small)
      }
      el.width = el.height = Math.round(el.clientWidth * Math.min(devicePixelRatio, 2))
      redraw()
    })
    observer.observe(el)
    resize.observe(el)
    document.addEventListener('visibilitychange', sync)
    el.onpointerdown = e => {
      el.setPointerCapture(e.pointerId)
      drag = { x: e.clientX, y: e.clientY }
      sync()
    }
    el.onpointermove = e => {
      if (!drag || !el.hasPointerCapture(e.pointerId)) return
      angles.y += (e.clientX - drag.x) * 0.009
      angles.x -= (e.clientY - drag.y) * 0.009
      drag = { x: e.clientX, y: e.clientY }
      redraw()
    }
    el.onlostpointercapture = () => {
      drag = null
      sync()
    }
    el.onkeydown = e => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return
      e.preventDefault()
      angles.x += e.key === 'ArrowUp' ? 0.15 : e.key === 'ArrowDown' ? -0.15 : 0
      angles.y += e.key === 'ArrowRight' ? 0.15 : e.key === 'ArrowLeft' ? -0.15 : 0
      redraw()
    }
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      document.removeEventListener('visibilitychange', sync)
      el.onpointerdown = el.onpointermove = el.onlostpointercapture = el.onkeydown = null
    }
  }, [shape, paused, theme])
  return (
    <figure className="sculpture">
      <svg
        className="instrument"
        aria-hidden="true"
        viewBox="0 0 600 600"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="300" cy="300" r="278" strokeOpacity=".32" strokeWidth=".7" />
        <circle cx="300" cy="300" r="287" strokeDasharray="1 4.009" strokeWidth="4" opacity=".48" />
        <circle
          cx="300"
          cy="300"
          r="289"
          strokeDasharray="1 29.264"
          strokeWidth="9"
          opacity=".68"
        />
        <path d="M7 300h30m526 0h30M300 7v30m0 526v30" />
        <ellipse
          cx="300"
          cy="300"
          rx="323"
          ry="134"
          transform="rotate(-34 300 300)"
          opacity=".46"
          strokeWidth=".8"
        />
        <g fill="currentColor" stroke="none">
          <circle cx="32" cy="481" r="3.5" />
          <circle cx="568" cy="119" r="3.5" />
          <path d="M102 55l2 9 9 2-9 2-2 9-2-9-9-2 9-2zM521 501l1.5 7 7 1.5-7 1.5-1.5 7-1.5-7-7-1.5 7-1.5z" />
        </g>
      </svg>
      <div className="orbit" key={shape}>
        <canvas
          title="Drag to rotate"
          ref={canvas}
          tabIndex={0}
          aria-label={`3D ${shapes[shape]}. Drag or use arrow keys to rotate.`}
        />
      </div>
      <span className="rotate-note">Drag to rotate</span>
      <figcaption>
        <button
          aria-label="Previous project"
          onClick={() => setShape((shape + projects.length - 1) % projects.length)}
        >
          <ArrowLeft size={18} />
        </button>
        <button className="exhibit" aria-live="polite" onClick={() => openProject(shape)}>
          <small>
            0{shape + 1} / 0{projects.length}
          </small>{' '}
          {projects[shape].name} <ArrowUpRight size={15} />
        </button>
        <button aria-label="Next project" onClick={() => setShape((shape + 1) % projects.length)}>
          <ArrowRight size={18} />
        </button>
        <button
          title={paused ? 'Play' : 'Pause'}
          aria-label={paused ? 'Play animation' : 'Pause animation'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </figcaption>
    </figure>
  )
}
