import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://moveis-santo-antonio.vercel.app"),
  title:
    "Móveis Santo Antônio | Móveis Planejados, Modulados e Pronta Entrega em Itapema - SC",
  description:
    "Há mais de 22 anos transformando lares em Itapema, Porto Belo e região. Móveis planejados em MDF, modulados, estofados a pronta entrega e Ponta de Estoque com entrega e montagem próprias.",
  keywords: [
    "Móveis Santo Antônio",
    "Móveis em Itapema",
    "Móveis Planejados Itapema",
    "Móveis Sob Medida MDF Itapema",
    "Móveis Modulados Itapema",
    "Ponta de Estoque Móveis Itapema",
    "Loja de Móveis Meia Praia",
    "Loja de Móveis Morretes Itapema",
    "Porto Belo móveis",
  ],
  openGraph: {
    title: "Móveis Santo Antônio | A Loja do Seu Lar em Itapema - SC",
    description:
      "Mais de 22 anos de tradição familiar em Itapema. Projetos sob medida em MDF, modulados, pronta entrega, Ponta de Estoque e atendimento 100% online pelo WhatsApp.",
    url: "https://moveis-santo-antonio.vercel.app",
    siteName: "Móveis Santo Antônio",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1600,
        height: 900,
        alt: "Móveis Santo Antônio — Showroom de móveis planejados e pronta entrega em Itapema - SC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Móveis Santo Antônio | Móveis Planejados e Pronta Entrega em Itapema",
    description:
      "3 unidades em Itapema - SC (Matriz Morretes, Filial Meia Praia e Ponta de Estoque). Entrega e montagem próprias.",
    images: ["/images/hero-desktop.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FurnitureStore",
      "@id": "https://moveis-santo-antonio.vercel.app/#matriz",
      name: "Móveis Santo Antônio – Matriz (Morretes)",
      legalName: "Móveis Santo Antônio Itapema Ltda",
      taxID: "79.875.522/0001-97",
      image: "https://moveis-santo-antonio.vercel.app/images/hero-desktop.jpg",
      url: "https://moveis-santo-antonio.vercel.app",
      telephone: "+55-47-99618-9553",
      priceRange: "$$",
      paymentAccepted: "Cartão de Crédito, Cartão de Débito, Pagamento por Aproximação (NFC)",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rua 406-C, nº 149 - Bairro Morretes",
        addressLocality: "Itapema",
        addressRegion: "SC",
        postalCode: "88220-000",
        addressCountry: "BR",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:30",
          closes: "18:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday"],
          opens: "08:30",
          closes: "13:00",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.6",
        reviewCount: "89",
      },
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Estacionamento próprio gratuito", value: true },
        { "@type": "LocationFeatureSpecification", name: "Acessibilidade para cadeirantes", value: true },
        { "@type": "LocationFeatureSpecification", name: "Wi-Fi gratuito", value: true },
      ],
      sameAs: [
        "https://www.instagram.com/moveisstoantonio/",
        "https://www.instagram.com/moveissantoantoniopontaestoque/",
        "https://www.facebook.com/moveissantoantonioitp/",
        "https://linktr.ee/moveisstoantonio",
      ],
    },
    {
      "@type": "FurnitureStore",
      "@id": "https://moveis-santo-antonio.vercel.app/#meia-praia",
      name: "Móveis Santo Antônio – Filial (Meia Praia)",
      image: "https://moveis-santo-antonio.vercel.app/images/cat-sala-estar.jpg",
      telephone: "+55-47-3224-3565",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Terceira Avenida, esquina com Rua 252 - Bairro Meia Praia",
        addressLocality: "Itapema",
        addressRegion: "SC",
        postalCode: "88220-000",
        addressCountry: "BR",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:30",
          closes: "18:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday"],
          opens: "08:30",
          closes: "13:00",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "30",
      },
    },
    {
      "@type": "FurnitureStore",
      "@id": "https://moveis-santo-antonio.vercel.app/#ponta-de-estoque",
      name: "Móveis Santo Antônio – Ponta de Estoque (Morretes)",
      image: "https://moveis-santo-antonio.vercel.app/images/cat-ponta-estoque.jpg",
      telephone: "+55-48-99903-6959",
      priceRange: "$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rua 424, nº 413, esquina com Rua 412A - Bairro Morretes",
        addressLocality: "Itapema",
        addressRegion: "SC",
        postalCode: "88220-000",
        addressCountry: "BR",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday"],
          opens: "08:00",
          closes: "16:00",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "1",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#F8F6F1] text-[#191614] antialiased selection:bg-[#9E6B43]/20 selection:text-[#191614]">
        <div
          aria-hidden="true"
          className="editorial-grain pointer-events-none fixed inset-0 z-40 opacity-[0.025]"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
