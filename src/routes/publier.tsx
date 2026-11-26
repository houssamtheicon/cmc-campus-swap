import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/SiteLayout";
import { categories, modeLabel, type Mode } from "@/lib/products";

export const Route = createFileRoute("/publier")({
  head: () => ({
    meta: [
      { title: "Publier un article — CMC SWAP" },
      { name: "description", content: "Publie tes fournitures à vendre, échanger ou donner en quelques secondes." },
      { property: "og:title", content: "Publier un article — CMC SWAP" },
      { property: "og:description", content: "Formulaire simple pour publier une annonce sur CMC SWAP." },
    ],
  }),
  component: Publier,
});

const schema = z.object({
  title: z.string().trim().min(3, "Titre trop court").max(80),
  category: z.string().min(1, "Choisis une catégorie"),
  mode: z.enum(["vente", "echange", "don"]),
  price: z.string().max(6).optional(),
  description: z.string().trim().max(500),
  contact: z.string().trim().min(6, "Contact requis").max(60),
});

const field = "mt-1 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:border-primary";

function Publier() {
  const [mode, setMode] = useState<Mode>("vente");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = schema.safeParse({ ...data, mode });
    if (!r.success) return setError(r.error.issues[0]?.message ?? "Erreur");
    setError("");
    setDone(true);
  }

  return (
    <SiteLayout>
      <div className="mx-auto max-w-xl px-4 py-12">
        <h1 className="text-3xl font-extrabold">Publier un article</h1>
        <p dir="rtl" className="mt-1 text-lg text-muted-foreground">نشر شي حاجة</p>
        {done ? (
          <div className="mt-8 rounded-2xl bg-accent p-8 text-center">
            <p className="text-2xl font-bold">Merci ! 🎉</p>
            <p className="mt-2 text-muted-foreground">Ton annonce a été envoyée (démo). · شكرا!</p>
            <button onClick={() => setDone(false)} className="mt-6 rounded-full bg-primary px-6 py-2 font-semibold text-primary-foreground">Publier un autre</button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="block text-sm font-medium">Photo<input type="file" accept="image/*" name="photo" className={field} /></label>
            <label className="block text-sm font-medium">Titre<input name="title" maxLength={80} placeholder="Ex : Calculatrice Casio fx-991" className={field} /></label>
            <label className="block text-sm font-medium">Catégorie
              <select name="category" className={field} defaultValue="">
                <option value="" disabled>Choisir…</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.fr} · {c.ar}</option>)}
              </select>
            </label>
            <div>
              <p className="text-sm font-medium">Type d'annonce</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(Object.keys(modeLabel) as Mode[]).map((m) => (
                  <button type="button" key={m} onClick={() => setMode(m)} className={`rounded-xl border-2 py-3 text-sm font-semibold ${mode === m ? "border-primary bg-accent" : "border-border"}`}>
                    {modeLabel[m].fr}<br /><span className="font-normal text-muted-foreground">{modeLabel[m].ar}</span>
                  </button>
                ))}
              </div>
            </div>
            {mode === "vente" && <label className="block text-sm font-medium">Prix (DH)<input name="price" type="number" min={0} max={99999} className={field} /></label>}
            <label className="block text-sm font-medium">Description<textarea name="description" maxLength={500} rows={4} className={field} /></label>
            <label className="block text-sm font-medium">Contact (téléphone ou e-mail)<input name="contact" maxLength={60} className={field} /></label>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <button className="w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground hover:bg-primary/90">Publier · نشر</button>
          </form>
        )}
      </div>
    </SiteLayout>
  );
}
