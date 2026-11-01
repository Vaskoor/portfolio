import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/portfolio/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const SITE_URL = "https://bhaskarkaphle.com.np";

/**
 * Root metadata for the Bhaskar Kaphle portfolio.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bhaskar Kaphle — ML/AI & Full-Stack Engineer",
    template: "%s · Bhaskar Kaphle",
  },
  description:
    "Bhaskar Kaphle is a machine-learning and full-stack engineer building intelligent products with Next.js, React, Python, and applied AI. Portfolio of projects, research, and experience from Kathmandu, Nepal.",
  applicationName: "Bhaskar Kaphle Portfolio",
  keywords: [
    "Bhaskar Kaphle",
    "Vaskoor",
    "ML engineer Nepal",
    "AI engineer Nepal",
    "Next.js developer",
    "React developer",
    "full-stack engineer Kathmandu",
    "machine learning portfolio",
    "Nepal software engineer",
    "applied AI",
    "LLM agents",
  ],
  authors: [{ name: "Bhaskar Kaphle", url: SITE_URL }],
  creator: "Bhaskar Kaphle",
  publisher: "Bhaskar Kaphle",
  category: "technology",
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Bhaskar Kaphle — ML/AI & Full-Stack Engineer",
    description:
      "Machine-learning and full-stack engineer building intelligent products with Next.js, React, Python, and applied AI. Portfolio of projects, research, and experience.",
    url: SITE_URL,
    siteName: "Bhaskar Kaphle",
    type: "profile",
    locale: "en_US",
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "Bhaskar Kaphle — ML/AI & Full-Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhaskar Kaphle — ML/AI & Full-Stack Engineer",
    description:
      "ML/AI & full-stack engineer. Next.js · React · Python · applied AI. Building intelligent products from Kathmandu, Nepal.",
    images: ["/og.svg"],
  },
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
  other: {
    "profile:first_name": "Bhaskar",
    "profile:last_name": "Kaphle",
    "profile:username": "Vaskoor",
    "profile:gender": "male",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c1517" },
    { media: "(prefers-color-scheme: light)", color: "#f7faf6" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          // No-flash theme bootstrap — apply stored theme before paint
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('bk-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'dark';}if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
