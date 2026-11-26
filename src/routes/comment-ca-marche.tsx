import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, Search, MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/comment-ca-marche")({
  head: () => ({
    meta: [
      { title: "Comment ça marche — CMC SWAP" },
      { name: "description", content: "Publie, trouve, contacte : CMC SWAP en 3 étapes simples." },
      { property: "og:title", content: "Comment ça marche — CMC SWAP" },
      { property: "og:description", content: "Publie, trouve, contacte : trois étapes pour échanger entre étudiants." },
    ],
  }),
  component: How,
});

const steps = [
  { icon: Camera, fr: "Publier", ar: "نشر", t: "Prends une photo, choisis vente, échange ou don, et publie en 1 minute." },
  { icon: Search, fr: "Trouver", ar: "قلب", t: "Parcours le catalogue par catégorie et trouve ce dont tu as besoin." },
  { icon: MessageCircle, fr: "Contacter", ar: "تواصل", t: "Contacte l'étudiant et retrouvez-vous au CMC pour l'échange." },
];

function How() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-6xl px-4 py-14 text-center">
        <h1 className="text-3xl font-extrabold md:text-5xl">Comment ça marche ?</h1>
        <p dir="rtl" className="mt-2 text-xl text-muted-foreground">كيفاش خدام؟</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.fr} className="rounded-3xl border border-border p-8 text-left">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground"><s.icon /></span>
                <span className="text-5xl font-extrabold text-secondary">{i + 1}</span>
              </div>
              <h2 className="mt-6 text-xl font-bold">{s.fr} <span dir="rtl" className="text-muted-foreground">· {s.ar}</span></h2>
              <p className="mt-2 text-muted-foreground">{s.t}</p>
            </div>
          ))}
        </div>
        <Link to="/publier" className="mt-12 inline-block rounded-full bg-primary px-8 py-3 font-semibold text-primary-foreground">Commencer</Link>
      </div>
    </SiteLayout>
  );
}
