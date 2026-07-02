import type { Metadata, Viewport } from "next";
import { Inter, Montserrat, Syne } from "next/font/google";
import PublicShell from "@/components/site/PublicShell";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const SITE_URL = "https://touseefzahid.com";
const SITE_NAME = "Touseef Zahid";
const TITLE =
  "Touseef Zahid — Freelancer, Entrepreneur & Founder of Growth Nexus";
const DESCRIPTION =
  "Touseef Zahid designs and builds digital products end to end — brand, website, and the platform behind it. Freelancer, entrepreneur, and founder of Growth Nexus. 200+ projects shipped, 4+ years of deliberate practice.";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Touseef Zahid",
    "freelancer",
    "entrepreneur",
    "founder",
    "Growth Nexus",
    "web designer",
    "web developer",
    "digital products",
    "custom web applications",
    "e-commerce development",
    "Shopify",
    "Next.js developer",
    "onemanprophecy",
  ],
  authors: [{ name: "Touseef Zahid", url: SITE_URL }],
  creator: "Touseef Zahid",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Touseef Zahid — Freelancer, Entrepreneur & Founder of Growth Nexus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
    creator: "@onemanprophecy",
  },
};

export const viewport: Viewport = {
  themeColor: "#3B35C9",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Touseef Zahid",
      alternateName: "@onemanprophecy",
      url: `${SITE_URL}/`,
      image: OG_IMAGE,
      jobTitle: "Freelancer, Entrepreneur & Founder",
      description: DESCRIPTION,
      worksFor: {
        "@type": "Organization",
        name: "Growth Nexus",
      },
      knowsAbout: [
        "Web Design",
        "Web Development",
        "E-commerce",
        "Custom Web Applications",
        "Branding",
        "Digital Products",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Touseef Zahid — Digital Product Design & Development",
      url: `${SITE_URL}/`,
      image: OG_IMAGE,
      founder: { "@id": `${SITE_URL}/#person` },
      description:
        "End-to-end digital product design and development — brand, website, and the platform behind it.",
      areaServed: "Worldwide",
      hasOfferCatalog: { "@id": `${SITE_URL}/#offers` },
    },
    {
      "@type": "OfferCatalog",
      "@id": `${SITE_URL}/#offers`,
      name: "Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web Design & Development",
            description:
              "Custom websites designed and built end to end, from brand to launch.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "E-commerce Development",
            description:
              "Online stores built on Shopify and custom platforms, engineered for conversion.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Web Applications",
            description:
              "Bespoke web platforms and internal tools built with modern frameworks.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Branding & Identity",
            description:
              "Brand systems that carry consistently from identity to interface.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Product Strategy",
            description:
              "Strategy and execution in one place, so the work is considered — not improvised.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Ongoing Partnership",
            description:
              "Long-term collaboration on digital products — fewer clients, deeper work.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${montserrat.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
