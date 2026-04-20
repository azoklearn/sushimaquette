import { motion } from 'framer-motion'

export default function FloatingOrder() {
  return (
    <motion.a
      href="#contact"
      data-cursor
      data-cursor-label="Contact"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-6 right-6 md:bottom-10 md:right-10 z-40 inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full glass-gold btn-shine animate-glow-pulse"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-500 opacity-60" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500" />
      </span>
      <span className="text-[11px] tracking-widest2 uppercase text-bone-50">Réserver</span>
      <span className="flex items-center justify-center w-9 h-9 rounded-full bg-gold-500 text-ink-900 transition-transform duration-500 group-hover:rotate-12">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      </span>
    </motion.a>
  )
}
