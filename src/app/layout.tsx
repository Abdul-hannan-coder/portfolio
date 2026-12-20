import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "block",
});

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "block",
});

const SITE_DESCRIPTION =
  "Abdul Hannan is a GoHighLevel and AI automation developer in Lahore, Pakistan. I build CRM automations, sales funnels, lead pipelines and n8n workflows for businesses.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.abdulhannan.dev/#website",
      url: "https://www.abdulhannan.dev",
      name: "Abdul Hannan Portfolio",
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": "https://www.abdulhannan.dev/#person",
      name: "Abdul Hannan",
      url: "https://www.abdulhannan.dev",
      image: "https://www.abdulhannan.dev/pf.png",
      jobTitle: "GoHighLevel & AI Automation Developer",
      description: SITE_DESCRIPTION,
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
      knowsAbout: ["GoHighLevel", "n8n", "Marketing automation", "CRM automation", "Next.js", "AI automation"],
      sameAs: [
        "https://github.com/Abdul-hannan-coder",
        "https://www.linkedin.com/in/abdul-hannan-bhatti/",
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.abdulhannan.dev'),
  alternates: { canonical: "./" },
  title: {
    default: "Abdul Hannan | GoHighLevel & AI Automation Expert",
    template: "%s | Abdul Hannan",
  },
  description: SITE_DESCRIPTION,
  keywords: ["Abdul Hannan", "Full Stack Developer", "Automation Expert", "GoHighLevel Expert", "n8n", "Next.js", "React", "Tailwind CSS", "Marketing Funnels", "SaaS Developer"],
  authors: [{ name: "Abdul Hannan" }],
  creator: "Abdul Hannan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.abdulhannan.dev",
    title: "Abdul Hannan | GoHighLevel & AI Automation Expert",
    description: SITE_DESCRIPTION,
    siteName: "Abdul Hannan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Hannan | GoHighLevel & AI Automation Expert",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet"/>
      </head>
      <body
        className={`${inter.variable} ${sora.variable} flex min-h-screen p-4 md:p-8 lg:p-12 gap-8 selection:bg-primary-container selection:text-on-primary-container font-sans antialiased text-foreground bg-background overflow-x-hidden`}
      >
        <Sidebar />
        {children}
      </body>
    </html>
  );
}
