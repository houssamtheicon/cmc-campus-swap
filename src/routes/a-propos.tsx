import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — CMC SWAP" },
      { name: "description", content: "CMC SWAP, la marketplace solidaire des stagiaires de la Cité des Métiers et des Compétences de Laâyoune." },
      { property: "og:title", content: "À propos — CMC SWAP" },
      { property: "og:description", content: "Une initiative étudiante pour réutiliser les fournitures au CMC Laâyoune." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-3xl font-extrabold md:text-5xl">À propos de <span className="text-primary">CMC SWAP</span></h1>
        <p className="mt-6 text-lg text-muted-foreground">CMC SWAP est une marketplace pensée par et pour les stagiaires de la Cité des Métiers et des Compétences de Laâyoune. Notre objectif : réduire le gaspillage, alléger les dépenses de rentrée et renforcer l'entraide entre filières.</p>
        <p dir="rtl" className="mt-6 rounded-2xl bg-accent p-6 text-lg leading-loose">CMC SWAP منصة ديال الطلبة ديال CMC العيون. الهدف ديالنا: نقصو من التبذير، نخففو المصاريف، ونعاونو بعضياتنا.</p>
        <div className="mt-10 grid grid-cols-3 gap-4 text-center">
          {[["♻️", "Durable", "مستدام"], ["🤝", "Solidaire", "متضامن"], ["💸", "Économique", "رخيص"]].map(([e, fr, ar]) => (
            <div key={fr} className="rounded-2xl border border-border p-5">
              <p className="text-3xl">{e}</p><p className="mt-2 font-bold">{fr}</p><p dir="rtl" className="text-sm text-muted-foreground">{ar}</p>
            </div>
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}
