/* Fond de tout le site : dégradé doux aux couleurs de Bridge (cyan, menthe) sur blanc dominant, fixe derrière la page.
   Animé en douceur : la caméra dérive lentement et une seconde couche, retournée, passe en fondu
   par-dessus, ce qui fait glisser les couleurs comme un nuage. Rien ne bouge si l’animation est réduite. */

const SRC = "/assets/img/bg-degrade";

export default function SiteBackground() {
  const srcSet = `${SRC}-960.webp 960w, ${SRC}-1600.webp 1600w`;
  return (
    <div aria-hidden="true" className="bg-site pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="bg-site-a" src={`${SRC}-1600.webp`} srcSet={srcSet} sizes="100vw" alt="" fetchPriority="high" decoding="async" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="bg-site-b" src={`${SRC}-1600.webp`} srcSet={srcSet} sizes="100vw" alt="" decoding="async" />
    </div>
  );
}
