import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Loader() {
  const [done, setDone] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    let raf
    const start = performance.now()
    const dur = 2100
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur)
      setCount(Math.floor(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => setDone(true), 380)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-between px-8 pb-8 md:px-14 md:pb-14 bg-ink-900"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="absolute inset-0 noise opacity-[0.35] mix-blend-overlay pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-jp text-[88px] md:text-[140px] leading-none text-bone-50/90 kanji-shadow"
              aria-hidden
            >
              寿司
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-[10px] tracking-widest2 text-bone-400 uppercase"
            >
              Dar&nbsp;Sushii · Est.&nbsp;MMXXV
            </motion.div>
          </div>
          <div className="relative z-10 flex items-end gap-3">
            <span className="font-display italic text-5xl md:text-7xl gold-text tabular-nums">{String(count).padStart(2, '0')}</span>
            <span className="text-bone-400 text-xs tracking-widest2 pb-2">%</span>
          </div>
          <div className="relative z-10 text-[10px] tracking-widest2 text-bone-400 uppercase pb-2">
            Préparation · 極み
          </div>
          <motion.div
            className="absolute left-0 right-0 bottom-0 h-px bg-gold-500/60 origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: count / 100 }}
            transition={{ ease: 'linear' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
