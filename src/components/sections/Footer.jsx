export default function Footer() {
  return (
    <footer className="relative border-t border-bone-50/10 pt-16 pb-8 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="relative flex items-end justify-between pb-20">
          <div className="font-display italic text-[clamp(70px,15vw,240px)] leading-[0.8] tracking-[-0.04em] gold-text">
            Dar<span className="not-italic text-bone-50">.</span>
          </div>
          <div className="font-display italic text-[clamp(70px,15vw,240px)] leading-[0.8] tracking-[-0.04em] text-bone-50 hidden md:block">
            Sushii
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-6 border-t border-bone-50/10 pt-10">
          <div className="col-span-2 md:col-span-4">
            <div className="text-[10px] tracking-widest2 uppercase text-bone-400 mb-3">Adresse</div>
            <div className="text-bone-100/80 text-sm leading-relaxed">
              Blénod-les-PAM<br />
              Déplacements Grand Est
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
            <div className="text-[10px] tracking-widest2 uppercase text-bone-400 mb-3">Suivez</div>
            <ul className="space-y-2 text-sm">
              <li><a href="https://www.instagram.com/dar.sushii/" target="_blank" rel="noopener noreferrer" data-cursor className="hover:text-gold-300 transition-colors">Instagram ↗</a></li>
              <li><a href="https://www.tiktok.com/@dar.sushii" target="_blank" rel="noopener noreferrer" data-cursor className="hover:text-gold-300 transition-colors">TikTok ↗</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-2 md:text-right">
            <div className="text-[10px] tracking-widest2 uppercase text-bone-400 mb-3">Horaires</div>
            <div className="text-bone-100/80 text-sm leading-relaxed">
              Sur réservation<br />
              Commande 24h avant
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[10px] tracking-widest2 uppercase text-bone-400">
          <span>© {new Date().getFullYear()} Dar Sushii — Tous droits réservés</span>
          <span className="flex items-center gap-3">
            <span>極</span>
            <span className="h-px w-8 bg-bone-50/20" />
            <span>Site crafted with care</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
