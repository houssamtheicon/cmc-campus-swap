import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/catalogue", fr: "Catalogue", ar: "الكتالوغ" },
  { to: "/comment-ca-marche", fr: "Comment ça marche", ar: "كيفاش خدام" },
  { to: "/a-propos", fr: "À propos", ar: "علينا" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">⇄</span>
      CMC <span className="text-primary">SWAP</span>
    </Link>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Logo />
          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="text-sm font-medium text-muted-foreground hover:text-foreground" activeProps={{ className: "text-primary" }}>
                {n.fr}
              </Link>
            ))}
            <Link to="/publier" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Publier · <span dir="rtl">نشر</span>
            </Link>
          </nav>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="flex justify-between rounded-lg px-3 py-2 hover:bg-muted">
                {n.fr} <span dir="rtl" className="text-muted-foreground">{n.ar}</span>
              </Link>
            ))}
            <Link to="/publier" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-primary px-5 py-2 text-center font-semibold text-primary-foreground">Publier un article</Link>
          </nav>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-foreground text-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-extrabold">CMC <span className="text-primary">SWAP</span></p>
            <p className="text-sm text-secondary">Marketplace étudiante · CMC Laâyoune</p>
          </div>
          <p dir="rtl" className="text-sm text-secondary">بين الطلبة، لوازم كتدور 🔁</p>
          <p className="text-xs text-secondary">Projet étudiant — annonces fictives à titre d'exemple.</p>
        </div>
      </footer>
    </div>
  );
}
