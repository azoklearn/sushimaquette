import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { IMG } from '../../data/images'

const title = 'SUSHI TORI'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0])

  return (
    <section id="top" ref={ref} className="relative h-[100svh] w-full overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={IMG.hero}
          alt=""
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-ink-900/55" />
        <div className="absolute inset-0 vignette" />
        <div className="absolute inset-0 noise opacity-[0.18] mix-blend-overlay" />
      </motion.div>

      {/* top markers */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute top-28 md:top-24 left-0 right-0 flex items-center justify-between px-6 md:px-10 text-[10px] tracking-widest2 uppercase text-bone-50/60"
      >
        <span>Nº 001 · Restaurant</span>
        <span className="hidden md:block">8 place de l'Hôtel de Ville · Noailles</span>
        <span>60430</span>
      </motion.div>

      {/* center composition */}
      <motion.div style={{ opacity: fade }} className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -top-16 md:-top-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
            <img src="/logo.jpg" alt="Sushi Tori" className="w-16 h-16 md:w-20 md:h-20 object-contain rounded-full ring-1 ring-gold-500/60 shadow-[0_0_60px_-10px_rgba(197,16,131,0.85)]" />
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold-500/70" />
              <span className="font-jp text-xs tracking-[0.3em] text-gold-300 uppercase">鳥</span>
              <span className="h-px w-10 bg-gold-500/70" />
            </div>
          </div>
        </motion.div>

        <h1 className="relative leading-[0.92] text-balance">
          <span className="sr-only">{title}</span>
          <span className="block font-display font-light text-[clamp(52px,11vw,180px)] tracking-[-0.04em]" aria-hidden>
            {title.split('').map((c, i) => (
              <motion.span
                key={i}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 2.2 + i * 0.05,
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
                style={{ marginRight: c === ' ' ? '0.3em' : 0 }}
              >
                {c === ' ' ? '\u00A0' : c}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.1, duration: 1.2 }}
          className="mt-8 flex items-center justify-center gap-4 text-[13px] md:text-sm tracking-widest2 uppercase text-bone-100/80"
        >
          <span className="gold-text font-display italic normal-case tracking-tight text-lg">L'art</span>
          <span>du sushi · Noailles</span>
          <span aria-hidden>🥢</span>
        </motion.p>

        <motion.a
          href="#menu"
          data-cursor
          data-cursor-label="Menu"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.4, duration: 1 }}
          className="group relative mt-14 inline-flex items-center gap-5 pl-7 pr-2 py-2 rounded-full border border-bone-100/25 btn-shine hover:border-gold-500/70 transition-colors duration-500"
        >
          <span className="text-[11px] tracking-widest2 uppercase text-bone-50">Découvrir le menu</span>
          <span className="flex items-center justify-center w-11 h-11 rounded-full bg-bone-50 text-ink-900 transition-all duration-500 group-hover:bg-gold-500">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </motion.a>
      </motion.div>

      {/* side vertical */}
      <motion.div
        style={{ opacity: fade }}
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 items-center gap-3 text-[10px] tracking-widest2 uppercase text-bone-50/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 3.5 }}
      >
        <span className="h-16 w-px bg-bone-50/30" />
        <span style={{ writingMode: 'vertical-rl' }} className="rotate-180">
          Sur place &nbsp;·&nbsp; À emporter &nbsp;·&nbsp; Noailles 60430
        </span>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] tracking-widest2 uppercase text-bone-50/60">Scroll</span>
        <div className="relative h-10 w-px bg-bone-50/25 overflow-hidden">
          <span className="absolute left-0 top-0 block h-5 w-px bg-gold-500 animate-scroll-hint" />
        </div>
      </motion.div>

      {/* bottom hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-px hairline" />
    </section>
  )
}
