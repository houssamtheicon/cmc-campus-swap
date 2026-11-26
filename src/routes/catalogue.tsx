import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { categories, modeLabel, products, type Mode } from "@/lib/products";

const search = z.object({ cat: z.enum(["livres", "calculatrices", "cahiers", "informatique"]).optional() });

export const Route = createFileRoute("/catalogue")({
  validateSearch: (s) => search.parse(s),
  head: () => ({
    meta: [
      { title: "Catalogue — CMC SWAP" },
      { name: "description", content: "Livres, calculatrices, cahiers et matériel informatique entre étudiants du CMC Laâyoune." },
      { property: "og:title", content: "Catalogue — CMC SWAP" },
      { property: "og:description", content: "Parcours les fournitures disponibles à la vente, à l'échange ou en don." },
    ],
  }),
  component: Catalogue,
});

function Catalogue() {
  const { cat } = Route.useSearch();
  const [mode, setMode] = useState<Mode | "all">("all");
  const [q, setQ] = useState("");
  const list = products.filter((p) => (!cat || p.category === cat) && (mode === "all" || p.mode === mode) && p.title.toLowerCase().includes(q.toLowerCase()));
  const chip = (active: boolean) => `rounded-full border px-4 py-1.5 text-sm font-medium transition ${active ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`;

  return (
    <SiteLayout>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-extrabold md:text-4xl">Catalogue <span dir="rtl" className="text-muted-foreground">· الكتالوغ</span></h1>
        <p className="mt-1 text-sm text-muted-foreground">Tous les articles affichés sont des exemples fictifs.</p>
        <input value={q} onChange={(e) => setQ(e.target.value.slice(0, 80))} placeholder="Rechercher un article…" className="mt-6 w-full rounded-full border border-input bg-muted px-5 py-3 outline-none focus:border-primary" />
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/catalogue" search={{}} className={chip(!cat)}>Tout</Link>
          {categories.map((c) => <Link key={c.id} to="/catalogue" search={{ cat: c.id }} className={chip(cat === c.id)}>{c.fr}</Link>)}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => setMode("all")} className={chip(mode === "all")}>Tous types</button>
          {(Object.keys(modeLabel) as Mode[]).map((m) => <button key={m} onClick={() => setMode(m)} className={chip(mode === m)}>{modeLabel[m].fr} · {modeLabel[m].ar}</button>)}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        {list.length === 0 && <p className="py-16 text-center text-muted-foreground">Aucun article trouvé · ما كاين والو</p>}
      </div>
    </SiteLayout>
  );
}
