/* Fond de tout le site : blanc, avec de grandes volutes floutées en dégradé cyan → menthe
   (comme un drapé de soie). Fixe derrière la page, il dérive très lentement. */

export default function SilkBackground() {
  return (
    <div aria-hidden="true" className="silk pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg className="silk-layer" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="silk-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#04cbfc" />
            <stop offset="1" stopColor="#86fba6" />
          </linearGradient>
          <linearGradient id="silk-b" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#04cbfc" />
            <stop offset="1" stopColor="#86fba6" />
          </linearGradient>
          <filter id="silk-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="70" />
          </filter>
        </defs>
        <g filter="url(#silk-blur)">
          {/* volute en haut à gauche, qui s’enroule vers le centre */}
          <path
            fill="url(#silk-a)"
            opacity="0.34"
            d="M-200,-200 L930,-200 C780,60 560,40 500,250 C450,430 300,540 -200,600 Z"
          />
          <path
            fill="none"
            stroke="url(#silk-a)"
            strokeWidth="110"
            strokeLinecap="round"
            opacity="0.18"
            d="M520,120 C700,10 980,90 1000,320 C1020,520 860,600 1060,780"
          />
          {/* volute en bas à droite */}
          <path
            fill="url(#silk-b)"
            opacity="0.3"
            d="M1800,1100 L680,1100 C840,840 1080,860 1130,650 C1170,470 1310,380 1800,330 Z"
          />
        </g>
      </svg>
    </div>
  );
}
