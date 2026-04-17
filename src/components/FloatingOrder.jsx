import { motion } from 'framer-motion'

export default function FloatingOrder() {
  return (
    <motion.a
      href="https://www.instagram.com/dar.sushii/"
      target="_blank"
      rel="noopener noreferrer"
      data-cursor
      data-cursor-label="Order"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-6 right-6 md:bottom-10 md:right-10 z-40 inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full glass-gold btn-shine animate-glow-pulse"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-500 opacity-60" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500" />
      </span>
      <span className="text-[11px] tracking-widest2 uppercase text-bone-50">Commander</span>
      <span className="flex items-center justify-center w-9 h-9 rounded-full bg-gold-500 text-ink-900 transition-transform duration-500 group-hover:rotate-45">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M9 7h8v8"/></svg>
      </span>
    </motion.a>
  )
}
