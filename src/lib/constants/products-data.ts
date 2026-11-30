export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  price: string;
  isNew?: boolean;
  isBestseller?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Ayurvedic Hair Oil",
    tagline: "Pure & Cold-Pressed",
    description:
      "Deeply nourishing Bhringraj & Amla Ayurvedic hair oil for stronger roots & natural shine.",
    image: "/images/ashmira-hair-oil.png",
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 312,
    price: "₹599",
    isBestseller: true,
  },
  {
    id: "p2",
    name: "Ayurvedic Lip Balm",
    tagline: "Berry Tinted & Nourishing",
    description:
      "Botanical hibiscus & shea Ayurvedic lip balm that deeply hydrates with a natural berry tint.",
    image: "/images/ashmira-lip-balm.png",
    badge: "New",
    rating: 4.8,
    reviewCount: 187,
    price: "₹429",
    isNew: true,
  },
  {
    id: "p3",
    name: "Herbal Elixir",
    tagline: "Handcrafted Botanicals",
    description:
      "Rich Ayurvedic cream balm crafted with Ashwagandha & Sesame for deep restorative care.",
    image: "/images/ashmira-herbal-elixir.png",
    rating: 4.7,
    reviewCount: 248,
    price: "₹349",
  },
  {
    id: "p4",
    name: "Ayurvedic Face Serum",
    tagline: "Radiant & Balancing",
    description:
      "Golden Kumkumadi & Saffron Ayurvedic face serum for luminous, deeply nourished skin.",
    image: "/images/ashmira-face-serum.png",
    badge: "Editor's Pick",
    rating: 4.8,
    reviewCount: 156,
    price: "₹499",
  },
];
