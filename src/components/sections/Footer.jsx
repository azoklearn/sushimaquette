export default function Footer() {
  return (
    <footer className="relative border-t border-bone-50/10 pt-16 pb-8 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="relative flex items-end justify-between pb-20">
          <div className="font-display italic text-[clamp(60px,13vw,220px)] leading-[0.8] tracking-[-0.04em] gold-text">
            Sushi<span className="not-italic text-bone-50">.</span>
          </div>
          <div className="font-display italic text-[clamp(60px,13vw,220px)] leading-[0.8] tracking-[-0.04em] text-bone-50 hidden md:block">
            Tori
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-6 border-t border-bone-50/10 pt-10">
          <div className="col-span-2 md:col-span-4 flex items-start gap-4">
            <img src="/logo.jpg" alt="" className="w-12 h-12 rounded-full object-contain ring-1 ring-gold-500/30" />
            <div>
              <div className="text-[10px] tracking-widest2 uppercase text-bone-400 mb-3">Adresse</div>
              <div className="text-bone-100/80 text-sm leading-relaxed">
                8 place de l'Hôtel de Ville<br />
                60430 · Noailles
              </div>
            </div>
          </div>
          <div className="col-span-1 md:col-span-3">
            <div className="text-[10px] tracking-widest2 uppercase text-bone-400 mb-3">Navigation</div>
            <ul className="space-y-2 text-sm">
              <li><a href="#menu" data-cursor className="hover:text-gold-300 transition-colors">Menu</a></li>
              <li><a href="#galerie" data-cursor className="hover:text-gold-300 transition-colors">Galerie</a></li>
              <li><a href="#evenements" data-cursor className="hover:text-gold-300 transition-colors">Événements</a></li>
              <li><a href="#contact" data-cursor className="hover:text-gold-300 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div className="col-span-1 md:col-span-3">
            <div className="text-[10px] tracking-widest2 uppercase text-bone-400 mb-3">Nous trouver</div>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=8+place+de+l%27H%C3%B4tel+de+Ville+60430+Noailles"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor
                  className="hover:text-gold-300 transition-colors"
                >
                  Google Maps ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=8+place+de+l%27H%C3%B4tel+de+Ville+60430+Noailles"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor
                  className="hover:text-gold-300 transition-colors"
                >
                  Itinéraire ↗
                </a>
              </li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-2 md:text-right">
            <div className="text-[10px] tracking-widest2 uppercase text-bone-400 mb-3">Service</div>
            <div className="text-bone-100/80 text-sm leading-relaxed">
              Sur place<br />
              À emporter
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[10px] tracking-widest2 uppercase text-bone-400">
          <span>© {new Date().getFullYear()} Sushi Tori — Noailles · Tous droits réservés</span>
          <span className="flex items-center gap-3">
            <span>鳥</span>
            <span className="h-px w-8 bg-bone-50/20" />
            <span>Crafted with care</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
