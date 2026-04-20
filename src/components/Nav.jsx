import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const links = [
  { label: 'Menu', href: '#menu' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Événements', href: '#evenements' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 py-5 transition-colors duration-500"
      style={{ backgroundColor: scrolled ? 'rgba(5,5,5,0.72)' : 'transparent', backdropFilter: scrolled ? 'blur(14px)' : 'none' }}
    >
      <a href="#top" data-cursor className="flex items-center gap-3 group">
        <img src="/logo.jpg" alt="Sushi Tori" className="w-9 h-9 object-contain rounded-full ring-1 ring-gold-500/30 transition-all duration-500 group-hover:ring-gold-500/80" />
        <span className="flex items-baseline gap-2">
          <span className="font-display italic text-xl tracking-tight gold-text">Sushi</span>
          <span className="w-4 h-px bg-gold-500/70 transition-all duration-500 group-hover:w-8" />
          <span className="font-display text-xl tracking-tight text-bone-50">Tori</span>
          <span className="hidden md:inline text-[10px] tracking-widest2 uppercase text-bone-400 pl-1">Noailles</span>
        </span>
      </a>

      <nav className="hidden md:flex items-center gap-10">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            data-cursor
            className="relative text-[11px] tracking-widest2 uppercase text-bone-100/80 hover:text-bone-50 transition-colors"
          >
            {l.label}
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold-500 transition-all duration-500 hover:w-full" />
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <span className="hidden md:block text-[10px] tracking-widest2 uppercase text-bone-400">
          鳥 · Restaurant japonais
        </span>
      </div>
    </motion.header>
  )
}
