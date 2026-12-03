/* Fond de tout le site : blanc dominant, quelques touches de dégradé bleu Bridge (cyan → menthe)
   dans les coins, et de grandes vagues translucides par-dessus, comme l’image de référence.
   Tout dérive lentement (transformations seulement, donc léger). Immobile si l’animation est réduite. */

export default function SiteBackground() {
  return (
    <div aria-hidden="true" className="bg-site pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh overflow-hidden">
      {/* touches de couleur */}
      <span className="bg-site-tint bg-site-tint-l" />
      <span className="bg-site-tint bg-site-tint-tr" />
      <span className="bg-site-tint bg-site-tint-br" />

      {/* vagues translucides */}
      <svg className="bg-site-wave bg-site-wave-a" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <path d="M-60,110 C60,40 130,300 270,380 C430,470 630,300 790,330 C940,360 990,470 890,560 C770,670 570,560 480,700 C410,800 310,900 190,960 L-60,960 Z" />
      </svg>
      <svg className="bg-site-wave bg-site-wave-b" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <path d="M570,230 C650,110 880,140 960,250 C1040,360 950,490 810,530 C690,560 600,510 560,420 C530,355 525,295 570,230 Z" />
      </svg>
      <svg className="bg-site-wave bg-site-wave-c" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <path d="M600,960 C700,790 830,700 980,720 C1140,740 1200,860 1380,820 C1520,790 1580,690 1660,650 L1660,960 Z" />
      </svg>
    </div>
  );
}
