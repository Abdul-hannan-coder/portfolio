import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import ProfileHero from "@/components/ProfileHero";
import { TooltipProvider } from "@/components/ui/tooltip";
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
  "AI automation systems for med spas: lead capture, instant replies, booking, reminders and follow-up built with GoHighLevel, n8n and AI. By Abdul Hannan.";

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
      image: "https://www.abdulhannan.dev/abdul-hannan-portrait.png",
      jobTitle: "AI Automation System Expert",
      description: SITE_DESCRIPTION,
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
      knowsAbout: ["Med spa marketing automation", "GoHighLevel", "n8n", "CRM automation", "Lead generation automation", "AI automation", "Next.js"],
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
    default: "Abdul Hannan | AI Automation System Expert for Med Spas",
    template: "%s | Abdul Hannan",
  },
  description: SITE_DESCRIPTION,
  keywords: ["Abdul Hannan", "AI Automation System Expert", "Med Spa Automation", "GoHighLevel Expert", "n8n", "CRM Automation", "Lead Generation Automation", "Booking Automation"],
  authors: [{ name: "Abdul Hannan" }],
  creator: "Abdul Hannan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.abdulhannan.dev",
    title: "Abdul Hannan | AI Automation System Expert for Med Spas",
    description: SITE_DESCRIPTION,
    siteName: "Abdul Hannan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Hannan | AI Automation System Expert for Med Spas",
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
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        {/* restore the saved sidebar state before first paint so there is no flicker */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('sidebar')==='collapsed')document.documentElement.dataset.sidebar='collapsed'}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet"/>
      </head>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${sora.variable} min-h-screen selection:bg-primary-container selection:text-on-primary-container font-sans antialiased text-foreground bg-background overflow-x-hidden`}
      >
        <TooltipProvider delayDuration={0}>
          <Sidebar />
          <div className="relative z-10 transition-[padding-left] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none lg:pl-[var(--sb-w)]">
            <div className="mx-auto max-w-[68rem] py-10 px-6 sm:px-10 lg:px-14">
              <ProfileHero />
              {children}
            </div>
          </div>
        </TooltipProvider>
      </body>
    </html>
  );
}
