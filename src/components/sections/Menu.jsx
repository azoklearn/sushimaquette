import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { CATEGORIES, MENU } from '../../data/menu'

export default function Menu() {
  const [active, setActive] = useState('sushi')
  const items = MENU[active]
  const cat = CATEGORIES.find((c) => c.id === active)

  return (
    <section id="menu" className="relative py-32 md:py-48 border-t border-bone-50/10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none noise opacity-[0.08] mix-blend-overlay" />

      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3 text-[10px] tracking-widest2 uppercase text-bone-400"
            >
              <span className="w-6 h-px bg-gold-500/80" />
              Chapitre II · La Carte
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display font-light text-[clamp(40px,6vw,96px)] leading-[0.98] tracking-[-0.02em]"
            >
              Le <span className="italic gold-text">menu</span>,
              <br />
              pensé comme un poème.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="max-w-sm text-[14px] leading-relaxed text-bone-100/70"
          >
            Filtrez par catégorie. Chaque création est préparée à la commande, pour préserver sa
            texture, sa fraîcheur et sa lumière.
          </motion.p>
        </div>

        {/* tabs */}
        <div className="relative mb-12 border-t border-b border-bone-50/10">
          <div className="flex flex-wrap md:flex-nowrap overflow-x-auto -mx-6 px-6">
            {CATEGORIES.map((c, i) => {
              const is = c.id === active
              return (
                <button
                  key={c.id}
                  data-cursor
                  onClick={() => setActive(c.id)}
                  className={`group relative flex-1 min-w-[180px] flex items-center justify-between px-4 md:px-6 py-6 text-left transition-colors duration-500 ${
                    is ? 'text-bone-50' : 'text-bone-400 hover:text-bone-100'
                  }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="text-[10px] tracking-widest2 text-bone-400/70">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-display italic text-xl md:text-2xl">{c.label}</span>
                  </span>
                  <span className="font-jp text-xs opacity-70">{c.jp}</span>
                  {is && (
                    <motion.span
                      layoutId="menuActive"
                      className="absolute inset-x-0 bottom-[-1px] h-px bg-gold-500"
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* header of category */}
        <div className="mb-10 flex items-end justify-between">
          <div>
            <div className="font-jp text-xs text-gold-300 tracking-[0.3em] mb-2">{cat.jp}</div>
            <div className="font-display italic text-3xl md:text-4xl">{cat.label}</div>
          </div>
          <div className="text-[11px] tracking-widest2 uppercase text-bone-400">{cat.subtitle}</div>
        </div>

        {/* grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-bone-50/10"
          >
            {items.map((item, i) => (
              <motion.article
                key={item.name + i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-ink-900 overflow-hidden"
                data-cursor
                data-cursor-label="Zoom"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-all duration-[1500ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
                  <div className="absolute inset-0 bg-ink-900/0 group-hover:bg-ink-900/20 transition-colors duration-700" />

                  {/* tag */}
                  <div className="absolute top-5 left-5 flex items-center gap-2">
                    <span className="w-5 h-px bg-gold-500" />
                    <span className="text-[9px] tracking-widest2 uppercase text-gold-300">{item.tag}</span>
                  </div>

                  {/* price top-right */}
                  <div className="absolute top-5 right-5 flex items-center gap-1 glass-gold rounded-full px-3 py-1">
                    <span className="font-display italic text-sm gold-text">{item.price}</span>
                  </div>

                  {/* hover overlay description */}
                  <div className="absolute inset-x-6 bottom-6 translate-y-2 opacity-90 transition-all duration-700 group-hover:translate-y-0">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl md:text-3xl tracking-tight leading-tight">{item.name}</h3>
                        <p className="mt-2 text-[12px] text-bone-100/70 tracking-wide">{item.detail}</p>
                      </div>
                      <span className="shrink-0 flex items-center justify-center w-10 h-10 rounded-full border border-bone-50/40 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-hover:bg-gold-500 group-hover:text-ink-900 group-hover:border-gold-500">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </span>
                    </div>
                    <div className="mt-5 h-px w-0 bg-gold-500 transition-all duration-[900ms] group-hover:w-full" />
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* footnote */}
        <div className="mt-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] tracking-widest2 uppercase text-bone-400">
          <span>— Préparé à la commande · 24h à l'avance recommandé</span>
          <a href="#contact" data-cursor className="text-bone-50 hover:text-gold-300 transition-colors inline-flex items-center gap-2">
            Passer commande <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
