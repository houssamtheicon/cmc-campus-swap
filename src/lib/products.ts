import books from "@/assets/books.jpg";
import calculator from "@/assets/calculator.jpg";
import notebooks from "@/assets/notebooks.jpg";
import laptop from "@/assets/laptop.jpg";

export type Category = "livres" | "calculatrices" | "cahiers" | "informatique";
export type Mode = "vente" | "echange" | "don";

export const categories: { id: Category; fr: string; ar: string }[] = [
  { id: "livres", fr: "Livres", ar: "كتوبة" },
  { id: "calculatrices", fr: "Calculatrices", ar: "ماكينات الحساب" },
  { id: "cahiers", fr: "Cahiers", ar: "الكراريس" },
  { id: "informatique", fr: "Informatique", ar: "المعلوميات" },
];

export const modeLabel: Record<Mode, { fr: string; ar: string }> = {
  vente: { fr: "À vendre", ar: "للبيع" },
  echange: { fr: "Échange", ar: "تبادل" },
  don: { fr: "Don", ar: "فابور" },
};

export type Product = { id: number; title: string; category: Category; mode: Mode; price?: number; condition: string; image: string; seller: string };

export const products: Product[] = [
  { id: 1, title: "Lot de 5 manuels de sciences", category: "livres", mode: "vente", price: 150, condition: "Bon état", image: books, seller: "Yassine — Digital" },
  { id: 2, title: "Calculatrice scientifique Casio", category: "calculatrices", mode: "vente", price: 120, condition: "Très bon état", image: calculator, seller: "Salma — Gestion" },
  { id: 3, title: "2 cahiers à spirale neufs", category: "cahiers", mode: "don", condition: "Neuf", image: notebooks, seller: "Omar — Industrie" },
  { id: 4, title: "PC portable Dell + souris", category: "informatique", mode: "vente", price: 1800, condition: "Usé, fonctionne", image: laptop, seller: "Hajar — Digital" },
  { id: 5, title: "Manuel de chimie", category: "livres", mode: "echange", condition: "Bon état", image: books, seller: "Ayoub — BTP" },
  { id: 6, title: "Calculatrice graphique", category: "calculatrices", mode: "echange", condition: "Bon état", image: calculator, seller: "Imane — Gestion" },
  { id: 7, title: "Cahiers grand format", category: "cahiers", mode: "vente", price: 20, condition: "Neuf", image: notebooks, seller: "Karim — Tourisme" },
  { id: 8, title: "Souris sans fil", category: "informatique", mode: "don", condition: "Très bon état", image: laptop, seller: "Nora — Digital" },
];
