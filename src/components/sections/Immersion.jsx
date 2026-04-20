import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { IMG } from '../../data/images'

function Reveal({ children, delay = 0 }) {
  return (
    <motion.span
      initial={{ y: '110%', opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ delay, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="block"
    >
      {children}
    </motion.span>
  )
}

export default function Immersion() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], ['-10%', '15%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['10%', '-12%'])
  const y3 = useTransform(scrollYProgress, [0, 1], ['-5%', '8%'])

  return (
    <section ref={ref} className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 grid-luxe opacity-40 pointer-events-none mask-fade-b" />
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 font-jp text-[22vw] text-bone-50/[0.025] select-none pointer-events-none leading-none">
        鳥
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-2 md:pt-4">
          <div className="flex md:flex-col items-center md:items-start gap-3 text-[10px] tracking-widest2 uppercase text-bone-400">
            <span className="w-6 h-px bg-gold-500/80" />
            <span>Chapitre I</span>
            <span className="hidden md:inline text-bone-400/50">Immersion</span>
          </div>
        </div>

        <div className="col-span-12 md:col-span-8 md:col-start-3">
          <h2 className="font-display font-light text-[clamp(34px,5.5vw,78px)] leading-[1.05] tracking-[-0.02em] text-balance">
            <Reveal>Chaque pièce est une <span className="italic gold-text">œuvre</span>.</Reveal>
            <Reveal delay={0.1}>Chaque bouchée, une <span className="italic">expérience</span>.</Reveal>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ delay: 0.4, duration: 1 }}
            className="mt-10 max-w-xl text-bone-100/70 text-[15px] leading-relaxed text-pretty"
          >
            Restaurant japonais au cœur de Noailles, Sushi Tori défend un répertoire contemporain
            de sushi d'auteur : riz vinaigré à la main, poissons nobles, lames affûtées au matin.
            Une cuisine précise, à déguster sur place ou à emporter.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 1 }}
            className="mt-14 grid grid-cols-3 gap-6 max-w-lg"
          >
            {[
              ['08', 'Pièces par plateau'],
              ['100%', 'À la commande'],
              ['鳥', 'Restaurant japonais'],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display italic text-3xl md:text-4xl gold-text">{n}</div>
                <div className="mt-2 text-[10px] tracking-widest2 uppercase text-bone-400">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* parallax image stack */}
        <div className="col-span-12 mt-20 md:mt-32 grid grid-cols-12 gap-4 md:gap-8">
          <motion.figure style={{ y: y1 }} className="col-span-6 md:col-span-4 aspect-[3/4] overflow-hidden relative">
            <img src={IMG.immersion1} alt="" className="w-full h-full object-cover transition-transform duration-[1400ms] hover:scale-105" />
            <figcaption className="absolute bottom-3 left-3 text-[9px] tracking-widest2 uppercase text-bone-50/80">紅 · Saumon</figcaption>
          </motion.figure>
          <motion.figure style={{ y: y2 }} className="col-span-6 md:col-span-4 md:mt-24 aspect-[4/5] overflow-hidden relative">
            <img src={IMG.immersion2} alt="" className="w-full h-full object-cover transition-transform duration-[1400ms] hover:scale-105" />
            <figcaption className="absolute bottom-3 left-3 text-[9px] tracking-widest2 uppercase text-bone-50/80">黒 · Précision</figcaption>
          </motion.figure>
          <motion.figure style={{ y: y3 }} className="col-span-12 md:col-span-4 aspect-[3/4] overflow-hidden relative">
            <img src={IMG.immersion3} alt="" className="w-full h-full object-cover transition-transform duration-[1400ms] hover:scale-105" />
            <figcaption className="absolute bottom-3 left-3 text-[9px] tracking-widest2 uppercase text-bone-50/80">金 · Signature</figcaption>
          </motion.figure>
        </div>
      </div>

      {/* marquee */}
      <div className="relative mt-32 border-y border-bone-50/10 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap py-6 font-display italic text-[clamp(32px,5vw,64px)] text-bone-50/90">
          {Array.from({ length: 2 }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-10 pr-10">
              <span>Noailles</span><span className="text-gold-500">✦</span>
              <span className="text-bone-400">précision</span><span className="text-gold-500">✦</span>
              <span>tradition</span><span className="text-gold-500">✦</span>
              <span className="text-bone-400">modernité</span><span className="text-gold-500">✦</span>
              <span>sushi d'auteur</span><span className="text-gold-500">✦</span>
              <span className="text-bone-400">à la commande</span><span className="text-gold-500">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
