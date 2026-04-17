import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    document.documentElement.classList.add('no-cursor')

    const pos = { x: innerWidth / 2, y: innerHeight / 2 }
    const ringPos = { x: pos.x, y: pos.y }

    const onMove = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      if (dot.current) {
        dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      }
      const el = e.target.closest('[data-cursor]')
      setHover(!!el)
      setLabel(el?.dataset.cursorLabel || '')
    }

    let raf
    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.12
      ringPos.y += (pos.y - ringPos.y) * 0.12
      if (ring.current) {
        ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%,-50%) scale(${hover ? 2.6 : 1})`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('mousemove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.documentElement.classList.remove('no-cursor')
    }
  }, [hover])

  return (
    <>
      <div
        ref={dot}
        className="pointer-events-none fixed top-0 left-0 z-[90] w-1 h-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500 mix-blend-difference"
      />
      <div
        ref={ring}
        className="pointer-events-none fixed top-0 left-0 z-[90] flex items-center justify-center w-10 h-10 rounded-full border border-bone-50/70 transition-[border-color,background] duration-300"
        style={{
          backgroundColor: hover ? 'rgba(200,169,106,0.15)' : 'transparent',
          borderColor: hover ? 'rgba(200,169,106,0.9)' : 'rgba(246,243,236,0.55)',
        }}
      >
        {label && (
          <span className="text-[9px] tracking-widest2 uppercase text-bone-50">{label}</span>
        )}
      </div>
    </>
  )
}
