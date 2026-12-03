export interface StoreUnit {
  id: "matriz" | "meia-praia" | "ponta-estoque";
  name: string;
  shortName: string;
  badge: string;
  address: string;
  landmark?: string;
  neighborhood: string;
  cep: string;
  phoneDisplay: string;
  phoneRaw: string;
  contactPerson?: string;
  whatsappUrl: string;
  mapsUrl: string;
  hoursWeek: string;
  hoursSat: string;
  rating: string;
  reviewCount?: number;
  highlightNote: string;
  isOutlet?: boolean;
}

export interface ProductCategory {
  index: string;
  id: string;
  title: string;
  tag: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  whatsappUrl: string;
  ctaLabel: string;
  isOutlet?: boolean;
}

export interface DnaPillar {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface CustomerReview {
  id: string;
  category: string;
  quote: string;
  date: string;
  unitContext: string;
}

export const COMPANY = {
  name: "Móveis Santo Antônio",
  legalName: "Móveis Santo Antônio Itapema Ltda",
  cnpj: "79.875.522/0001-97",
  foundedDisplay: "DESDE 2000 • REGISTRO ORIGINAL EM 1987",
  region: "Itapema, Porto Belo e região litorânea de SC",
  profile: "Empresa familiar liderada por mulheres",
  slogans: [
    "Há mais de 20 anos transformando seu lar!",
    "Móveis Santo Antônio, a loja do seu lar",
    "Tradição e confiança em Itapema",
  ],
} as const;

export const UNITS: StoreUnit[] = [
  {
    id: "matriz",
    name: "Unidade 1 – Matriz (Morretes)",
    shortName: "Matriz Morretes",
    badge: "MATRIZ • MORRETES",
    address: "Rua 406-C, nº 149 – Bairro Morretes, Itapema – SC",
    neighborhood: "Morretes",
    cep: "88220-000",
    phoneDisplay: "(47) 99618-9553",
    phoneRaw: "5547996189553",
    whatsappUrl:
      "https://wa.me/5547996189553?text=Ol%C3%A1%21+Vim+pelo+site+da+M%C3%B3veis+Santo+Ant%C3%B4nio+e+gostaria+de+atendimento+na+Matriz+%28Morretes%29.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+406-C%2C+149+Morretes+Itapema+SC+88220-000",
    hoursWeek: "Seg a Sex: 08h30 às 12h00 e 13h30 às 18h30",
    hoursSat: "Sábado: 08h30 às 13h00",
    rating: "4,6",
    reviewCount: 89,
    highlightNote: "Showroom completo: planejados em MDF, modulados e pronta entrega.",
  },
  {
    id: "meia-praia",
    name: "Unidade 2 – Filial (Meia Praia)",
    shortName: "Filial Meia Praia",
    badge: "FILIAL • MEIA PRAIA",
    address: "Terceira Avenida, esquina com Rua 252 – Bairro Meia Praia, Itapema – SC",
    neighborhood: "Meia Praia",
    cep: "88220-000",
    phoneDisplay: "(47) 3224-3565",
    phoneRaw: "554732243565",
    whatsappUrl:
      "https://wa.me/554732243565?text=Ol%C3%A1%21+Vim+pelo+site+da+M%C3%B3veis+Santo+Ant%C3%B4nio+e+gostaria+de+atendimento+na+Filial+%28Meia+Praia%29.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Terceira+Avenida+esquina+Rua+252+Meia+Praia+Itapema+SC+88220-000",
    hoursWeek: "Seg a Sex: 08h30 às 12h00 e 13h30 às 18h30",
    hoursSat: "Sábado: 08h30 às 13h00",
    rating: "4,9",
    reviewCount: 30,
    highlightNote: "Atendimento próximo à praia com salas, estofados, jantar e planejados.",
  },
  {
    id: "ponta-estoque",
    name: "Unidade 3 – Ponta de Estoque (Morretes)",
    shortName: "Ponta de Estoque",
    badge: "PONTA DE ESTOQUE & TROCA",
    address: "Rua 424, nº 413, esquina com Rua 412A – Bairro Morretes, Itapema – SC",
    landmark: "Em frente à Agromaf e ao Sicredi",
    neighborhood: "Morretes",
    cep: "88220-000",
    phoneDisplay: "(48) 99903-6959",
    phoneRaw: "5548999036959",
    contactPerson: "Reinaldo",
    whatsappUrl:
      "https://wa.me/5548999036959?text=Ol%C3%A1%2C+Reinaldo%21+Vim+pelo+site+e+tenho+interesse+nos+m%C3%B3veis+da+Ponta+de+Estoque+%2F+Troca.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+424%2C+413+Morretes+Itapema+SC+88220-000",
    hoursWeek: "Seg a Sex: 08h00 às 18h00",
    hoursSat: "Sábado: 08h00 às 16h00",
    rating: "5,0",
    highlightNote: "Peças únicas de showroom com desconto, usados e troca na compra de novos.",
    isOutlet: true,
  },
];

export const CATEGORIES: ProductCategory[] = [
  {
    index: "01",
    id: "planejados",
    title: "Móveis Planejados & Sob Medida",
    tag: "MARCENARIA EM MDF",
    description:
      "Projetos personalizados em MDF para cozinhas, dormitórios, roupeiros, banheiros e áreas gourmet com aproveitamento milimétrico.",
    highlights: ["Cozinhas e áreas gourmet", "Roupeiros e dormitórios", "Banheiros sob medida"],
    image: "/images/cat-planejados.jpg",
    imageAlt: "Cozinha planejada sob medida em MDF amadeirado nogueira e laca fosca",
    whatsappUrl:
      "https://wa.me/5547996189553?text=Ol%C3%A1%21+Vim+pelo+site+da+M%C3%B3veis+Santo+Ant%C3%B4nio+e+gostaria+de+or%C3%A7amento+para+M%C3%B3veis+Planejados+Sob+Medida+em+MDF.",
    ctaLabel: "ORÇAR PROJETO SOB MEDIDA",
  },
  {
    index: "02",
    id: "modulados",
    title: "Móveis Modulados",
    tag: "ENTREGA MAIS ÁGIL",
    description:
      "Soluções adaptáveis com estética de projeto personalizado e prazo de entrega mais rápido que a marcenaria tradicional.",
    highlights: ["Módulos adaptáveis", "Acabamento de alto padrão", "Instalação pela equipe própria"],
    image: "/images/cat-modulados.jpg",
    imageAlt: "Roupeiro modulado em MDF carvalho natural com portas de vidro canelado",
    whatsappUrl:
      "https://wa.me/5547996189553?text=Ol%C3%A1%21+Vim+pelo+site+da+M%C3%B3veis+Santo+Ant%C3%B4nio+e+tenho+interesse+em+M%C3%B3veis+Modulados.",
    ctaLabel: "CONSULTAR MODULADOS",
  },
  {
    index: "03",
    id: "sala-estar",
    title: "Sala de Estar & Estofados",
    tag: "PRONTA ENTREGA",
    description:
      "Estofados retráteis, reclináveis e curvos, além de poltronas, pufes, racks, painéis para TV e mesas de centro.",
    highlights: ["Estofados curvos e retráteis", "Poltronas e pufes", "Racks e painéis de TV"],
    image: "/images/cat-sala-estar.jpg",
    imageAlt: "Sala de estar contemporânea com estofado em linho claro, poltrona de madeira e painel ripado",
    whatsappUrl:
      "https://wa.me/554732243565?text=Ol%C3%A1%21+Vim+pelo+site+da+M%C3%B3veis+Santo+Ant%C3%B4nio+e+quero+ver+op%C3%A7%C3%B5es+de+Sala+de+Estar+e+Estofados+a+pronta+entrega.",
    ctaLabel: "VER ESTOFADOS E SALA",
  },
  {
    index: "04",
    id: "sala-jantar",
    title: "Sala de Jantar & Mesas",
    tag: "MADEIRA, VIDRO & LACA",
    description:
      "Mesas de jantar em madeira, vidro ou laca, cadeiras estofadas e laminadas, cristaleiras e buffets para receber com conforto.",
    highlights: ["Mesas madeira, vidro e laca", "Cadeiras estofadas e laminadas", "Cristaleiras e buffets"],
    image: "/images/cat-sala-jantar.jpg",
    imageAlt: "Sala de jantar elegante com mesa em madeira natural, cadeiras estofadas e buffet",
    whatsappUrl:
      "https://wa.me/554732243565?text=Ol%C3%A1%21+Vim+pelo+site+da+M%C3%B3veis+Santo+Ant%C3%B4nio+e+tenho+interesse+em+Mesas+e+Sala+de+Jantar.",
    ctaLabel: "VER SALAS DE JANTAR",
  },
  {
    index: "05",
    id: "dormitorios",
    title: "Dormitórios, Colchões & Decoração",
    tag: "CONFORTO & AMBIENTAÇÃO",
    description:
      "Camas, colchões, cabeceiras, cômodas e criados-mudos combinados a espelhos, tapetes, quadros e plantas decorativas.",
    highlights: ["Camas, colchões e cabeceiras", "Cômodas e criados-mudos", "Espelhos, tapetes e quadros"],
    image: "/images/cat-dormitorios.jpg",
    imageAlt: "Dormitório acolhedor com cabeceira estofada em linho, criados-mudos em madeira e espelho",
    whatsappUrl:
      "https://wa.me/5547996189553?text=Ol%C3%A1%21+Vim+pelo+site+da+M%C3%B3veis+Santo+Ant%C3%B4nio+e+quero+conhecer+Dormit%C3%B3rios%2C+Colch%C3%B5es+e+Decora%C3%A7%C3%A3o.",
    ctaLabel: "VER DORMITÓRIOS E DECOR",
  },
  {
    index: "06",
    id: "ponta-estoque",
    title: "Ponta de Estoque & Troca de Usados",
    tag: "UNIDADE EXCLUSIVA • MORRETES",
    description:
      "Móveis novos com pequenas avarias e peças únicas de showroom com desconto, compra e venda de usados e sistema de troca: seu móvel usado entra como parte do pagamento na compra de um novo.",
    highlights: [
      "Peças únicas de showroom com desconto",
      "Compra e venda de móveis usados",
      "Sistema de troca na compra do novo",
    ],
    image: "/images/cat-ponta-estoque.jpg",
    imageAlt: "Seleção curada de móveis e poltronas em showroom com iluminação quente",
    whatsappUrl:
      "https://wa.me/5548999036959?text=Ol%C3%A1%2C+Reinaldo%21+Vim+pelo+site+e+tenho+interesse+nos+m%C3%B3veis+da+Ponta+de+Estoque+%2F+Troca.",
    ctaLabel: "FALAR COM REINALDO (PONTA DE ESTOQUE)",
    isOutlet: true,
  },
];

export const DNA_PILLARS: DnaPillar[] = [
  {
    index: "01",
    title: "Projetos Sob Medida & Modulados em MDF",
    description:
      "Cozinhas, roupeiros, dormitórios, banheiros e áreas gourmet projetados para cada parede, unindo acabamento preciso e entrega ágil.",
  },
  {
    index: "02",
    title: "Entrega e Montagem Próprias",
    description:
      "Logística interna ágil — tanto para pronta entrega quanto para encomendas — com equipe própria de montagem e serviço de assistência/reparo.",
  },
  {
    index: "03",
    title: "Unidade Exclusiva Ponta de Estoque & Troca",
    description:
      "Peças únicas de showroom e móveis novos com pequenas avarias com desconto, além de compra, venda e troca com seu usado como parte do pagamento.",
  },
  {
    index: "04",
    title: "Infraestrutura Completa nas Lojas",
    description:
      "Estacionamento próprio e gratuito, acessibilidade completa (entrada, vagas e banheiros adaptados), Wi-Fi gratuito e pagamento por cartão ou aproximação (NFC).",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Escolha pelo WhatsApp ou na Loja",
    description:
      "Visite uma das 3 unidades em Itapema ou envie uma mensagem para nossa equipe consultar estoque, linhas e prazos.",
  },
  {
    index: "02",
    title: "Fotos, Medidas & Orçamento",
    description:
      "Atendimento 100% online: enviamos fotos reais, medidas exatas e detalhes do acabamento para você fechar sem sair de casa.",
  },
  {
    index: "03",
    title: "Entrega Própria Ágil na Região",
    description:
      "Frota própria atendendo Itapema, Porto Belo e região litorânea de SC com agilidade na pronta entrega e nas encomendas.",
  },
  {
    index: "04",
    title: "Montagem Especializada & Assistência",
    description:
      "Equipe própria realiza a montagem completa no seu lar e oferece suporte contínuo de assistência e reparo.",
  },
];

export const REVIEWS: CustomerReview[] = [
  {
    id: "rev-whatsapp",
    category: "COMPRA PELO WHATSAPP",
    quote:
      "Fiz toda a minha compra pelo WhatsApp, a atendente foi super atenciosa e tirou todas as minhas dúvidas, mandou fotos e falou detalhes sobre o sofá que eu estava interessada.",
    date: "Julho/2025",
    unitContext: "Atendimento Online • Google Review",
  },
  {
    id: "rev-montagem",
    category: "ENTREGA E MONTAGEM",
    quote:
      "Quero parabenizar a loja e toda a equipe pela compra, entrega e a montagem do roupeiro em MDF.",
    date: "Maio/2025",
    unitContext: "Roupeiro em MDF • Google Review",
  },
  {
    id: "rev-prazo",
    category: "PRAZO E PREÇO",
    quote:
      "Atendimento nota 1.000, produtos com preços ótimos e prazo de entrega super rápido, tanto nos móveis da loja quanto na linha de encomendas.",
    date: "Fevereiro/2025",
    unitContext: "Pronta Entrega & Encomendas • Google Review",
  },
  {
    id: "rev-durabilidade",
    category: "DURABILIDADE E FIDELIDADE",
    quote:
      "Ótimo atendimento, já comprei alguns móveis, cadeiras e mesas e durou anos! Recomendo a loja em Meia Praia na rua 252.",
    date: "Agosto/2026",
    unitContext: "Filial Meia Praia • Google Review",
  },
  {
    id: "rev-sob-medida",
    category: "MÓVEIS SOB MEDIDA",
    quote:
      "Possui também o diferencial, por ser uma loja, de fazer móveis sob medida. Atendimento excelente, móveis de extrema qualidade e preço de acordo com os produtos.",
    date: "Maio/2024",
    unitContext: "Projetos Sob Medida • Google Review",
  },
];

export const FACILITIES = [
  {
    id: "parking",
    title: "Estacionamento Próprio Gratuito",
    detail: "Vagas próprias e facilidade para estacionar nas lojas.",
  },
  {
    id: "accessibility",
    title: "Acessibilidade Completa",
    detail: "Entrada, estacionamento e banheiros adaptados para cadeirantes.",
  },
  {
    id: "wifi",
    title: "Wi-Fi Gratuito para Clientes",
    detail: "Conexão disponível em loja durante seu atendimento.",
  },
  {
    id: "payment",
    title: "Cartões & Aproximação (NFC)",
    detail: "Crédito, débito e pagamento por aproximação.",
  },
] as const;

export const SOCIAL_LINKS = {
  instagramMain: {
    handle: "@moveisstoantonio",
    url: "https://www.instagram.com/moveisstoantonio/",
  },
  instagramOutlet: {
    handle: "@moveissantoantoniopontaestoque",
    url: "https://www.instagram.com/moveissantoantoniopontaestoque/",
  },
  facebook: {
    label: "facebook.com/moveissantoantonioitp (~9,1 mil seguidores)",
    url: "https://www.facebook.com/moveissantoantonioitp/",
  },
  linktree: {
    label: "linktr.ee/moveisstoantonio",
    url: "https://linktr.ee/moveisstoantonio",
  },
} as const;
