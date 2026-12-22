"use client";

import { useEffect, useRef } from "react";
import type { Tone } from "./full-screen-sheet";

// Capsule contours from the Studio Welcome sign-in artwork.
const contours = [
  'M27.9093 0.540253H82.6409C97.7324 0.540253 110.01 11.5248 110.01 25.0305C110.01 38.5349 97.7324 49.5207 82.6409 49.5207H27.9093C12.8178 49.5207 0.540253 38.5349 0.540253 25.0305C0.540253 11.5248 12.8178 0.540253 27.9093 0.540253Z',
  'M55.1039 25.0301C55.1039 38.3792 43.0275 49.1996 28.132 49.1996C13.2353 49.1996 1.16005 38.3792 1.16005 25.0301C1.16005 11.6822 13.2353 0.861862 28.132 0.861862C43.0275 0.861862 55.1039 11.6822 55.1039 25.0301Z',
  'M55.1043 25.0301C55.1043 38.3792 43.4401 49.1996 29.0512 49.1996C14.6623 49.1996 2.99813 38.3792 2.99813 25.0301C2.99813 11.6822 14.6623 0.861862 29.0512 0.861862C43.4401 0.861862 55.1043 11.6822 55.1043 25.0301Z',
  'M55.1035 25.0301C55.1035 38.3792 44.6458 49.1996 31.7459 49.1996C18.8448 49.1996 8.38715 38.3792 8.38715 25.0301C8.38715 11.6822 18.8448 0.861862 31.7459 0.861862C44.6458 0.861862 55.1035 11.6822 55.1035 25.0301Z',
  'M55.1033 25.0301C55.1033 38.3792 46.5649 49.1996 36.0322 49.1996C25.4982 49.1996 16.9598 38.3792 16.9598 25.0301C16.9598 11.6822 25.4982 0.861862 36.0322 0.861862C46.5649 0.861862 55.1033 11.6822 55.1033 25.0301Z',
  'M55.1038 25.0301C55.1038 38.3792 49.0662 49.1996 41.6172 49.1996C34.1695 49.1996 28.1319 38.3792 28.1319 25.0301C28.1319 11.6822 34.1695 0.861862 41.6172 0.861862C49.0662 0.861862 55.1038 11.6822 55.1038 25.0301Z',
  'M55.1034 25.0301C55.1034 38.3792 51.9777 49.1996 48.1228 49.1996C44.2678 49.1996 41.1421 38.3792 41.1421 25.0301C41.1421 11.6822 44.2678 0.861862 48.1228 0.861862C51.9777 0.861862 55.1034 11.6822 55.1034 25.0301Z',
  'M109.391 25.0301C109.391 38.3792 97.3144 49.1996 82.4189 49.1996C67.5222 49.1996 55.447 38.3792 55.447 25.0301C55.447 11.6822 67.5222 0.861862 82.4189 0.861862C97.3144 0.861862 109.391 11.6822 109.391 25.0301Z',
  'M107.553 25.0301C107.553 38.3792 95.889 49.1996 81.5 49.1996C67.1111 49.1996 55.447 38.3792 55.447 25.0301C55.447 11.6822 67.1111 0.861862 81.5 0.861862C95.889 0.861862 107.553 11.6822 107.553 25.0301Z',
  'M102.163 25.0301C102.163 38.3792 91.7057 49.1996 78.8058 49.1996C65.9046 49.1996 55.447 38.3792 55.447 25.0301C55.447 11.6822 65.9046 0.861862 78.8058 0.861862C91.7057 0.861862 102.163 11.6822 102.163 25.0301Z',
  'M93.5905 25.0301C93.5905 38.3792 85.0521 49.1996 74.5194 49.1996C63.9854 49.1996 55.447 38.3792 55.447 25.0301C55.447 11.6822 63.9854 0.861862 74.5194 0.861862C85.0521 0.861862 93.5905 11.6822 93.5905 25.0301Z',
  'M82.4189 25.0301C82.4189 38.3792 76.3813 49.1996 68.9323 49.1996C61.4846 49.1996 55.447 38.3792 55.447 25.0301C55.447 11.6822 61.4846 0.861862 68.9323 0.861862C76.3813 0.861862 82.4189 11.6822 82.4189 25.0301Z',
  'M69.4083 25.0301C69.4083 38.3792 66.2826 49.1996 62.4276 49.1996C58.5727 49.1996 55.447 38.3792 55.447 25.0301C55.447 11.6822 58.5727 0.861862 62.4276 0.861862C66.2826 0.861862 69.4083 11.6822 69.4083 25.0301Z',
  'M15.0985 3.76211H95.4518',
  'M8.64769 8.11248H101.903',
  'M4.55115 12.9462H105.999',
  'M1.86519 18.7467H108.685',
  'M0.937597 25.0306H109.613',
  'M1.86519 31.3145H108.685',
  'M4.55115 37.115H105.999',
  'M8.64769 41.9488H101.903',
  'M15.0985 46.2991H95.4518',
]

type Point = { x: number; y: number }

const center = { x: 55.275, y: 25.03 }

function distance(point: Point) {
  return (point.x - center.x) ** 2 + (point.y - center.y) ** 2
}

function sampleRoutes(path: SVGPathElement) {
  const length = path.getTotalLength()
  const points = Array.from({ length: 65 }, (_, index) =>
    path.getPointAtLength((index / 64) * length),
  )
  const closest = points.reduce(
    (best, point, index) =>
      distance(point) < distance(points[best]) ? index : best,
    0,
  )
  if (path.getAttribute('d')?.endsWith('Z')) {
    const loop = points.slice(closest, -1).concat(points.slice(0, closest + 1))
    const opposite = Math.floor(loop.length / 2)
    return [loop.slice(0, opposite + 1), loop.slice(opposite).reverse()]
  }
  return [points.slice(closest), points.slice(0, closest + 1).reverse()]
}

export function SheetWireframe({ tone }: { tone: Tone }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const paths = useRef<(SVGPathElement | null)[]>([])
  const refreshTone = useRef<() => void>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const routes = paths.current.flatMap((path) => path ? sampleRoutes(path) : [])
      .filter((route) => route.length > 1)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const scheme = window.matchMedia('(prefers-color-scheme: dark)')
    const style = getComputedStyle(canvas)
    const timing = (name: string) => Number.parseFloat(style.getPropertyValue(`--screen-sheet-wireframe-${name}`))
    const entranceDuration = timing('entrance')
    const waveDuration = timing('wave')
    const routeStagger = timing('route-stagger')
    const particleDuration = timing('particle')
    const particleStagger = timing('particle-stagger')
    const particleOffset = timing('particle-offset')
    let started = performance.now()
    let frame = 0
    let width = 0
    let height = 0
    let scale = 0
    let ink = ''

    function paint(now: number) {
      if (!context) return
      const elapsed = now - started
      const progress =
        motion.matches ? 1 : Math.min(1, elapsed / entranceDuration)
      const phase = elapsed / waveDuration
      const wave = motion.matches ? 0 : 3 * progress
      const project = (point: Point) => {
        const x = (point.x - center.x) * scale + width / 2
        const y = (point.y - center.y) * scale + height / 2
        return {
          x: x + Math.sin(y * 0.015 + phase) * wave * 0.42,
          y:
            y +
            Math.sin(x * 0.012 - phase) *
              Math.cos(y * 0.006 + phase * 0.35) *
              wave,
        }
      }
      context.clearRect(0, 0, width, height)
      context.strokeStyle = ink
      context.fillStyle = ink
      context.lineCap = 'round'
      for (const [index, route] of routes.entries()) {
        const delay = (index % 9) * routeStagger
        const time = Math.max(0, Math.min(1, (progress - delay) / (1 - delay)))
        if (time === 0) continue
        const end = (route.length - 1) * time * time * (3 - 2 * time)
        const position = (step: number) => {
          const previous = Math.max(
            0,
            Math.min(Math.floor(step), route.length - 1),
          )
          const start = project(route[previous])
          const next = project(route[Math.min(previous + 1, route.length - 1)])
          const fraction = step - previous
          return {
            x: start.x + (next.x - start.x) * fraction,
            y: start.y + (next.y - start.y) * fraction,
          }
        }

        const origin = position(0)
        context.globalAlpha = 0.24 * Math.sin(Math.PI * time)
        context.lineWidth = 0.7
        context.beginPath()
        context.moveTo(width / 2, height / 2)
        context.lineTo(origin.x, origin.y)
        context.stroke()

        context.globalAlpha = index < 8 ? 0.62 : 0.48
        context.lineWidth = index < 8 ? 1 : 0.75
        context.beginPath()
        context.moveTo(origin.x, origin.y)
        for (let step = 1; step <= Math.floor(end); step++) {
          const point = project(route[step])
          context.lineTo(point.x, point.y)
        }
        const tip = position(end)
        context.lineTo(tip.x, tip.y)
        context.stroke()

        if (!motion.matches && index % 6 === 0) {
          const travel = (elapsed / (particleDuration + index * particleStagger) + index * particleOffset) % 1
          const pixel = position(end * travel)
          const size = index % 12 === 0 ? 3 : 2
          context.globalAlpha = Math.sin(Math.PI * travel) * 0.95
          context.fillRect(pixel.x - size / 2, pixel.y - size / 2, size, size)
        }
      }
      if (!motion.matches)
        frame = requestAnimationFrame(paint)
    }

    function resize() {
      if (!canvas || !context) return
      width = canvas.clientWidth
      height = canvas.clientHeight
      scale = Math.min(width / 111.95, height / 51.46)
      const density = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * density)
      canvas.height = Math.round(height * density)
      context.setTransform(density, 0, 0, density, 0, 0)
      refreshColor()
    }

    function redraw() {
      cancelAnimationFrame(frame)
      paint(performance.now())
    }

    function refreshColor() {
      if (!canvas) return
      ink = getComputedStyle(canvas).color
      redraw()
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    const rootObserver = new MutationObserver(refreshColor)
    rootObserver.observe(document.documentElement, { attributes: true })
    scheme.onchange = refreshColor
    refreshTone.current = refreshColor
    motion.onchange = () => {
      started = performance.now()
      redraw()
    }
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      rootObserver.disconnect()
      scheme.onchange = null
      motion.onchange = null
      refreshTone.current = null
    }
  }, []);
  useEffect(() => {
    refreshTone.current?.()
  }, [tone]);

  return (
    <div data-screen-sheet-wireframe>
      <canvas ref={canvasRef} className="block size-full" />
      <svg
        className="absolute size-0"
        viewBox="-0.7 -0.7 111.95 51.46"
      >
        {contours.map((contour, index) => (
          <path key={contour} ref={(path) => { paths.current[index] = path; }} d={contour} />
        ))}
      </svg>
    </div>
  )
}
