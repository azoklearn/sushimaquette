import { motion } from 'framer-motion'

const Pin = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const Directions = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
    <polygon points="3 11 22 2 13 21 11 13 3 11" />
  </svg>
)

const MAPS = 'https://www.google.com/maps/search/?api=1&query=8+place+de+l%27H%C3%B4tel+de+Ville+60430+Noailles'
const DIRS = 'https://www.google.com/maps/dir/?api=1&destination=8+place+de+l%27H%C3%B4tel+de+Ville+60430+Noailles'

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 md:py-48 border-t border-bone-50/10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 font-jp text-[32vw] leading-none text-bone-50/[0.025] select-none">
          鳥
        </div>
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 text-[10px] tracking-widest2 uppercase text-bone-400"
        >
          <span className="h-px w-10 bg-gold-500/70" />
          <span>Chapitre V · Nous trouver</span>
          <span className="h-px w-10 bg-gold-500/70" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 font-display font-light text-[clamp(40px,6.5vw,112px)] leading-[0.98] tracking-[-0.03em] text-balance"
        >
          Au cœur de <span className="italic gold-text">Noailles</span>.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 1 }}
          className="mt-8 max-w-xl mx-auto text-[14px] leading-relaxed text-bone-100/70"
        >
          Installé place de l'Hôtel de Ville, Sushi Tori vous accueille sur place et à emporter.
          Nous vous recommandons de réserver pour un service fluide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mt-14 inline-flex flex-col items-center gap-3"
        >
          <span className="text-[10px] tracking-widest2 uppercase text-bone-400">Adresse</span>
          <span className="font-display italic text-3xl md:text-4xl gold-text">8 place de l'Hôtel de Ville</span>
          <span className="font-display text-2xl md:text-3xl text-bone-50">60430 · Noailles</span>
        </motion.div>

        <div className="mt-14 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-5">
          {[
            { href: MAPS, label: 'Google Maps', handle: 'Voir sur la carte', Icon: Pin },
            { href: DIRS, label: 'Itinéraire', handle: 'M\'y conduire', Icon: Directions },
          ].map(({ href, label, handle, Icon }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              data-cursor-label="Ouvrir"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
              className="group relative inline-flex items-center gap-5 pl-6 pr-2 py-2 rounded-full border border-bone-50/15 btn-shine hover:border-gold-500/60 transition-colors min-w-[280px] justify-between"
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 50px -4px rgba(197,16,131,0.55)')}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
            >
              <span className="flex items-center gap-3">
                <span className="text-gold-300 group-hover:text-gold-500 transition-colors"><Icon /></span>
                <span className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] tracking-widest2 uppercase text-bone-400">{label}</span>
                  <span className="font-display italic text-lg text-bone-50">{handle}</span>
                </span>
              </span>
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-bone-50 text-ink-900 transition-all duration-500 group-hover:bg-gold-500 group-hover:rotate-45">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M9 7h8v8"/></svg>
              </span>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 inline-flex items-center gap-4 text-[10px] tracking-widest2 uppercase text-bone-400"
        >
          <span className="w-8 h-px bg-bone-50/20" />
          Sur place · À emporter · Sur réservation
          <span className="w-8 h-px bg-bone-50/20" />
        </motion.div>

        {/* Map embed */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 1.1 }}
          className="mt-20 relative aspect-[16/7] overflow-hidden border border-bone-50/10 rounded-sm"
        >
          <iframe
            title="Sushi Tori — Noailles"
            src="https://www.google.com/maps?q=8+place+de+l%27H%C3%B4tel+de+Ville+60430+Noailles&output=embed"
            className="absolute inset-0 w-full h-full"
            style={{ filter: 'invert(0.92) grayscale(0.3) contrast(0.95)' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-gold-500/20 mix-blend-screen" />
        </motion.div>
      </div>
    </section>
  )
}
