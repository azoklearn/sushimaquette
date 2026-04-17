import { motion } from 'framer-motion'

const Instagram = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
)

const TikTok = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M19.5 7.7a6.6 6.6 0 0 1-4.2-1.5v8.4a5.3 5.3 0 1 1-5.3-5.3v2.5a2.8 2.8 0 1 0 2.8 2.8V2h2.5c.2 2.3 2 4.1 4.2 4.3v1.4z"/>
  </svg>
)

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 md:py-48 border-t border-bone-50/10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 font-jp text-[32vw] leading-none text-bone-50/[0.025] select-none">
          結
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
          <span>Chapitre V · Réservation</span>
          <span className="h-px w-10 bg-gold-500/70" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 font-display font-light text-[clamp(40px,6.5vw,112px)] leading-[0.98] tracking-[-0.03em] text-balance"
        >
          Réservation <span className="italic gold-text">uniquement</span>
          <br />
          via nos réseaux.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 1 }}
          className="mt-8 max-w-xl mx-auto text-[14px] leading-relaxed text-bone-100/70"
        >
          Écrivez-nous en message privé pour composer votre commande, votre événement, ou recevoir
          notre calendrier de disponibilités.
        </motion.p>

        <div className="mt-14 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-5">
          {[
            { href: 'https://www.instagram.com/dar.sushii/', label: 'Instagram', handle: '@dar.sushii', Icon: Instagram },
            { href: 'https://www.tiktok.com/@dar.sushii', label: 'TikTok', handle: '@dar.sushii', Icon: TikTok },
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
              className="group relative inline-flex items-center gap-5 pl-6 pr-2 py-2 rounded-full border border-bone-50/15 btn-shine hover:border-gold-500/60 transition-colors min-w-[260px] justify-between"
              style={{ transition: 'box-shadow 600ms' }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 50px -4px rgba(200,169,106,0.35)')}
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
          Blénod-les-PAM · Déplacements Grand Est
          <span className="w-8 h-px bg-bone-50/20" />
        </motion.div>
      </div>
    </section>
  )
}
