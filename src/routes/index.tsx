import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/lib/products";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CMC SWAP — Marketplace étudiante CMC Laâyoune" },
      { name: "description", content: "Vends, échange ou donne tes fournitures entre étudiants du CMC Laâyoune." },
      { property: "og:title", content: "CMC SWAP — Donne une deuxième vie à tes fournitures" },
      { property: "og:description", content: "La marketplace étudiante du CMC Laâyoune." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
        <div>
          <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">CMC Laâyoune · Étudiants</span>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Donne une <span className="text-primary">deuxième vie</span> à tes fournitures
          </h1>
          <p dir="rtl" className="mt-3 font-arabic text-2xl font-bold text-muted-foreground md:text-3xl">عطي لوازمك فرصة ثانية</p>
          <p className="mt-5 max-w-md text-muted-foreground">Livres, calculatrices, cahiers, matériel informatique : vends, échange ou donne entre stagiaires.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/catalogue" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">Voir le catalogue</Link>
            <Link to="/publier" className="rounded-full border-2 border-foreground px-6 py-3 font-semibold hover:bg-foreground hover:text-background">Publier un article</Link>
          </div>
        </div>
        <img src={hero} alt="Fournitures étudiantes" width={1280} height={960} className="rounded-3xl object-cover shadow-[var(--shadow-card)]" />
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.id} to="/catalogue" search={{ cat: c.id }} className="rounded-2xl border border-border p-5 transition hover:border-primary hover:bg-accent">
              <p className="font-bold">{c.fr}</p>
              <p dir="rtl" className="text-sm text-muted-foreground">{c.ar}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold md:text-3xl">Derniers articles</h2>
            <p className="text-sm text-muted-foreground">Annonces fictives, à titre d'exemple</p>
          </div>
          <Link to="/catalogue" className="text-sm font-semibold text-primary">Tout voir →</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold md:text-3xl">Tu as des fournitures qui dorment ?</h2>
            <p dir="rtl" className="mt-1 text-lg">عندك شي حاجة ما بقيتيش محتاجها؟</p>
          </div>
          <Link to="/publier" className="rounded-full bg-background px-6 py-3 font-semibold text-foreground">Publier maintenant</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
