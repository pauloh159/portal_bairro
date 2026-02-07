export const fullBanners = [
  {
    id: 1,
    title: "Oferta Especial de Verão",
    brand: "Loja A",
    image: "https://placehold.co/1200x400/2563eb/white?text=Loja+A+-+Oferta+Especial",
    link: "#",
    description: "Aproveite os melhores descontos da estação!"
  },
  {
    id: 2,
    title: "Lançamento Exclusivo",
    brand: "Marca B",
    image: "https://placehold.co/1200x400/dc2626/white?text=Marca+B+-+Lançamento",
    link: "#",
    description: "Confira as novidades que preparamos para você."
  },
  {
    id: 3,
    title: "Descontos Imperdíveis",
    brand: "Empresa C",
    image: "https://placehold.co/1200x400/16a34a/white?text=Empresa+C+-+Descontos",
    link: "#",
    description: "Toda a loja com até 50% de desconto."
  }
];

export const medBanners = [
  {
    id: 1,
    brand: "Cliente Gold 1",
    image: "https://placehold.co/1200x200/9333ea/white?text=Cliente+Gold+1",
    link: "#",
    description: "Parceiro oficial do portal."
  },
  {
    id: 2,
    brand: "Cliente Gold 2",
    image: "https://placehold.co/1200x200/ea580c/white?text=Cliente+Gold+2",
    link: "#",
    description: "Serviços de qualidade garantida."
  },
  {
    id: 3,
    brand: "Cliente Gold 3",
    image: "https://placehold.co/1200x200/0891b2/white?text=Cliente+Gold+3",
    link: "#",
    description: "As melhores soluções para o seu dia a dia."
  }
];

// Generate 27 mini banners
export const miniBanners = Array.from({ length: 27 }, (_, i) => ({
  id: i + 1,
  brand: `Parceiro ${i + 1}`,
  image: `https://placehold.co/300x150/${Math.floor(Math.random()*16777215).toString(16)}/white?text=Parceiro+${i + 1}`,
  link: "#",
  discount: `${Math.floor(Math.random() * 20) + 5}% OFF`
}));

// Generate 30 list items
export const listCompanies = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  name: `Empresa Local ${i + 1}`,
  category: ["Serviços", "Comércio", "Alimentação"][Math.floor(Math.random() * 3)],
  description: "Descrição breve dos serviços oferecidos pela empresa.",
  phone: "(11) 99999-9999",
  link: "#"
}));
