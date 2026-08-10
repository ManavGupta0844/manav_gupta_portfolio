import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Manav Gupta | Software Developer Portfolio",
  description: "Portfolio of Manav Gupta, a Software Developer specialized in building scalable full-stack applications across web and mobile platforms. Focused on high-performance systems, latency optimization, and intuitive UX.",
  keywords: ["Manav Gupta", "Software Developer", "Full Stack Engineer", "React", "Next.js", "Java", "Node.js", "React Native", "Portfolio", "Bangalore", "India"],
  authors: [{ name: "Manav Gupta" }],
  creator: "Manav Gupta",
  metadataBase: new URL("https://manavgupta.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://manavgupta.vercel.app",
    title: "Manav Gupta | Software Developer Portfolio",
    description: "Building scalable full-stack applications with hands-on experience across web and mobile platforms.",
    siteName: "Manav Gupta Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Manav Gupta Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manav Gupta | Software Developer Portfolio",
    description: "Building scalable full-stack applications with hands-on experience across web and mobile platforms.",
    creator: "@ManavGupta0844",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#030303",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Manav Gupta",
  "jobTitle": "Software Developer",
  "url": "https://manavgupta.vercel.app",
  "telephone": "+91-8544970148",
  "email": "gmanav405@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bangalore",
    "addressCountry": "India"
  },
  "sameAs": [
    "https://github.com/ManavGupta0844",
    "https://linkedin.com/in/manav-gupta2804"
  ],
  "knowsAbout": [
    "Software Development",
    "Full-Stack Web Development",
    "React.js",
    "Next.js",
    "React Native",
    "Java",
    "Node.js",
    "TypeScript",
    "Python",
    "PostgreSQL",
    "MongoDB",
    "BigQuery",
    "Elasticsearch",
    "Redis",
    "Docker",
    "Kubernetes",
    "OpenAI GPT-5"
  ],
  "worksFor": {
    "@type": "Organization",
    "name": "MountBlue Technologies",
    "sameAs": "https://www.mountblue.io"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-background-dark text-gray-100 font-sans selection:bg-accent-indigo/30 selection:text-white"
      >
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
