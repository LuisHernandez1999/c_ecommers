export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  sizes: string[];
  colors: string[];
  featured?: boolean;
  newArrival?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Vestido Longo Floral Grace",
    price: 189.90,
    originalPrice: 249.90,
    image: "/images/product-1.jpg",
    category: "Vestidos",
    description: "Vestido longo com estampa floral delicada, perfeito para cultos e eventos especiais. Tecido leve e confortavel com caimento elegante.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Bege", "Rosa"],
    featured: true,
    newArrival: true,
  },
  {
    id: "2",
    name: "Saia Plissada Elegance",
    price: 129.90,
    image: "/images/product-2.jpg",
    category: "Saias",
    description: "Saia midi plissada em tecido fluido, versatil para diversas ocasioes. Cinto embutido para ajuste perfeito.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Rosa Antigo", "Preto"],
    featured: true,
  },
  {
    id: "3",
    name: "Blusa Manga Longa Serenity",
    price: 89.90,
    image: "/images/product-3.jpg",
    category: "Blusas",
    description: "Blusa de manga longa em tecido macio, com detalhes delicados no punho. Ideal para compor looks elegantes.",
    sizes: ["P", "M", "G", "GG", "XG"],
    colors: ["Branco", "Creme"],
    featured: true,
  },
  {
    id: "4",
    name: "Conjunto Saia e Blusa Hope",
    price: 259.90,
    originalPrice: 329.90,
    image: "/images/product-4.jpg",
    category: "Conjuntos",
    description: "Conjunto harmonioso de saia longa e blusa, em tom verde salvia sofisticado. Perfeito para eventos especiais.",
    sizes: ["P", "M", "G"],
    colors: ["Verde Salvia"],
    featured: true,
    newArrival: true,
  },
  {
    id: "5",
    name: "Vestido Midi Faith",
    price: 169.90,
    image: "/images/product-5.jpg",
    category: "Vestidos",
    description: "Vestido midi em azul marinho com padrao sutil, perfeito para o dia a dia e cultos. Elegancia e conforto.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Azul Marinho"],
  },
  {
    id: "6",
    name: "Blazer Longo Virtue",
    price: 219.90,
    originalPrice: 279.90,
    image: "/images/product-6.jpg",
    category: "Blazers",
    description: "Blazer longo em tom camel sofisticado, peca coringa para looks de inverno. Forro acetinado.",
    sizes: ["P", "M", "G"],
    colors: ["Camel", "Preto"],
    newArrival: true,
  },
];

export const categories = [
  { name: "Vestidos", image: "/images/cat-vestidos.jpg", count: 24 },
  { name: "Saias", image: "/images/cat-saias.jpg", count: 18 },
  { name: "Blusas", image: "/images/cat-blusas.jpg", count: 32 },
];

export function formatPrice(price: number): string {
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
