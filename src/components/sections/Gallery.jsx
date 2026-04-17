import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { IMG } from '../../data/images'

const TILES = [
  { src: IMG.g1, span: 'md:col-span-5 md:row-span-2', ratio: 'aspect-[4/5]', jp: '紅' },
  { src: IMG.g2, span: 'md:col-span-4', ratio: 'aspect-square', jp: '玉' },
  { src: IMG.g3, span: 'md:col-span-3', ratio: 'aspect-[3/4]', jp: '月' },
  { src: IMG.g4, span: 'md:col-span-3', ratio: 'aspect-[3/4]', jp: '金' },
  { src: IMG.g5, span: 'md:col-span-4', ratio: 'aspect-square', jp: '風' },
  { src: IMG.g6, span: 'md:col-span-5', ratio: 'aspect-[4/3]', jp: '華' },
]

export default function Gallery() {
  const [open, setOpen] = useState(null)

  return (
    <section id="galerie" className="relative py-32 md:py-48 border-t border-bone-50/10">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-[10px] tracking-widest2 uppercase text-bone-400"
            >
              <span className="w-6 h-px bg-gold-500/80" />
              Chapitre III · Galerie
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="mt-6 font-display font-light text-[clamp(40px,6vw,96px)] leading-[0.98] tracking-[-0.02em]"
            >
              Instants <span className="italic gold-text">suspendus</span>.
            </motion.h2>
          </div>
          <p className="max-w-sm text-[14px] leading-relaxed text-bone-100/70">
            Un regard sur l'atelier, les matières, la main. Cliquez pour agrandir.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-12 md:auto-rows-[180px] gap-2 md:gap-4">
          {TILES.map((t, i) => (
            <motion.button
              key={i}
              onClick={() => setOpen(i)}
              data-cursor
              data-cursor-label="Voir"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ delay: i * 0.06, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden ${t.span} ${t.ratio} md:aspect-auto`}
            >
              <img
                src={t.src}
                alt=""
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-all duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink-900/20 group-hover:bg-ink-900/0 transition-colors duration-700" />
              <div className="absolute inset-0 backdrop-blur-0 group-hover:backdrop-blur-[2px] transition-[backdrop-filter] duration-700" />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <span className="font-jp text-bone-50/80 text-lg md:text-2xl kanji-shadow">{t.jp}</span>
                <span className="text-[9px] tracking-widest2 uppercase text-bone-50/60">
                  {String(i + 1).padStart(2, '0')} / {String(TILES.length).padStart(2, '0')}
                </span>
              </div>
              <div className="absolute inset-0 ring-0 group-hover:ring-1 ring-gold-500/50 transition-all duration-500" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-ink-900/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setOpen(null)}
          >
            <button
              onClick={() => setOpen(null)}
              className="absolute top-6 right-6 text-[10px] tracking-widest2 uppercase text-bone-100 flex items-center gap-2"
              data-cursor
            >
              Fermer
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-bone-50/30">✕</span>
            </button>
            <motion.img
              key={open}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              src={TILES[open].src}
              alt=""
              className="max-h-[85vh] max-w-[90vw] object-contain"
            />
            <div className="absolute bottom-8 left-0 right-0 flex items-center justify-between px-6 md:px-10 text-[10px] tracking-widest2 uppercase text-bone-400">
              <button data-cursor onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + TILES.length) % TILES.length) }}>← Précédent</button>
              <span>{String(open + 1).padStart(2, '0')} / {String(TILES.length).padStart(2, '0')}</span>
              <button data-cursor onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % TILES.length) }}>Suivant →</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
