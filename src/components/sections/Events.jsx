import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { IMG } from '../../data/images'

export default function Events() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '15%'])

  return (
    <section id="evenements" ref={ref} className="relative py-32 md:py-48 border-t border-bone-50/10 overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 opacity-40">
        <img src={IMG.event} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/70 to-ink-900" />
      </motion.div>

      <div className="relative mx-auto max-w-[1300px] px-6 md:px-10 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 text-[10px] tracking-widest2 uppercase text-bone-400"
          >
            <span className="w-6 h-px bg-gold-500/80" />
            Chapitre IV
          </motion.div>
        </div>
        <div className="col-span-12 md:col-span-9">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-light text-[clamp(42px,7vw,120px)] leading-[0.95] tracking-[-0.03em]"
          >
            <span className="block">Mariages.</span>
            <span className="block italic gold-text">Réceptions.</span>
            <span className="block">Événements privés.</span>
          </motion.h2>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
            {[
              {
                t: 'Sur mesure',
                d: 'Menus composés avec vous, en accord avec votre thème, votre lieu et vos invités. Nous travaillons à la pièce pour une qualité irréprochable.',
                n: 'i.',
              },
              {
                t: 'Service traiteur',
                d: 'De la mise en bouche à la pièce signature, présentée avec soin sur des supports d\'exception. Un univers visuel pensé pour la photographie.',
                n: 'ii.',
              },
              {
                t: 'Déplacements',
                d: 'Basé à Blénod-les-PAM, nous nous déplaçons dans tout le Grand Est pour orchestrer votre réception.',
                n: 'iii.',
              },
            ].map((c, i) => (
              <motion.div
                key={c.t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * i, duration: 0.9 }}
                className="relative group"
                data-cursor
              >
                <div className="font-display italic gold-text text-2xl mb-4">{c.n}</div>
                <h3 className="font-display text-2xl mb-3 tracking-tight">{c.t}</h3>
                <p className="text-[13px] leading-relaxed text-bone-100/70 text-pretty">{c.d}</p>
                <div className="mt-6 h-px w-10 bg-bone-50/25 transition-all duration-700 group-hover:w-full group-hover:bg-gold-500" />
              </motion.div>
            ))}
          </div>

          <motion.a
            href="https://www.instagram.com/dar.sushii/"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor
            data-cursor-label="Devis"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="group relative mt-16 inline-flex items-center gap-5 pl-7 pr-2 py-2 rounded-full border border-bone-100/25 btn-shine hover:border-gold-500/70 transition-colors"
          >
            <span className="text-[11px] tracking-widest2 uppercase text-bone-50">Demander un devis</span>
            <span className="flex items-center justify-center w-11 h-11 rounded-full bg-gold-500 text-ink-900 transition-transform duration-500 group-hover:rotate-45">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M9 7h8v8"/></svg>
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
