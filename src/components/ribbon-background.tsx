/* Fond de tout le site : l’image des rubans de verre (recolorée en bleu Bridge),
   fixe derrière la page. Animée en douceur : lent travelling de caméra, reflets irisés
   qui changent de teinte et un passage de lumière sur le verre. Rien ne bouge si
   l’animation est réduite. */

const SRC = "/assets/img/bg-rubans";

export default function RibbonBackground() {
  const srcSet = `${SRC}-1280.webp 1280w, ${SRC}-1920.webp 1920w, ${SRC}-2560.webp 2560w`;
  return (
    <div aria-hidden="true" className="bg-rubans pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh overflow-hidden">
      <div className="bg-rubans-cam">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${SRC}-1920.webp`} srcSet={srcSet} sizes="100vw" alt="" fetchPriority="high" decoding="async" />
        {/* même image, teinte décalée : en fondu, elle donne l’effet irisé du verre */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bg-rubans-iri" src={`${SRC}-1920.webp`} srcSet={srcSet} sizes="100vw" alt="" decoding="async" />
      </div>
      <span className="bg-rubans-sheen" />
    </div>
  );
}
