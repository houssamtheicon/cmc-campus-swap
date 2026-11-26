import { modeLabel, type Product } from "@/lib/products";

export function ProductCard({ p }: { p: Product }) {
  const m = modeLabel[p.mode];
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img src={p.image} alt={p.title} loading="lazy" width={816} height={816} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${p.mode === "vente" ? "bg-foreground text-background" : p.mode === "don" ? "bg-primary text-primary-foreground" : "bg-background text-foreground"}`}>
          {m.fr} · <span dir="rtl">{m.ar}</span>
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-background/90 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Exemple</span>
      </div>
      <div className="p-4">
        <p className="text-lg font-bold">{p.price ? `${p.price} DH` : p.mode === "don" ? "Gratuit" : "À échanger"}</p>
        <h3 className="mt-1 line-clamp-1 text-sm text-foreground">{p.title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{p.condition} · {p.seller}</p>
      </div>
    </article>
  );
}
