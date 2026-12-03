import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import { LEGAL_HTML, LEGAL_UPDATED } from "@/lib/legal";
import { constructMetadata } from "@/lib/utils";

export const metadata = constructMetadata({
  title: "Mentions légales · Bridge",
  description: "Mentions légales, données personnelles et cookies du site bridge-agency.eu.",
  path: "/mentions-legales",
});

export default function MentionsLegales() {
  return (
    <>
      <Header />
      <main id="contenu" className="container mx-auto max-w-3xl px-5 py-16 md:py-24">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">Bridge</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Mentions légales</h1>
        <p className="mt-3 text-neutral-500">Dernière mise à jour&nbsp;: {LEGAL_UPDATED}</p>
        <div
          className="mt-10 space-y-10 text-[15px] leading-7 text-neutral-700 [&_a]:font-medium [&_a]:text-neutral-900 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-neutral-900 [&_p+p]:mt-3 [&_strong]:font-semibold [&_strong]:text-neutral-900"
          dangerouslySetInnerHTML={{ __html: LEGAL_HTML }}
        />
      </main>
      <Footer />
    </>
  );
}
