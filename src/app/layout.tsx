import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kennedy — AI Engineer & Designer",
    template: "%s | Kennedy",
  },
  description:
    "Portfolio of Kennedy — AI Engineer, Designer, and Frontend Developer crafting intelligent, elegant experiences.",
  metadataBase: new URL("https://example.com"),
  icons: { icon: "/favicon.ico" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://example.com",
    siteName: "Kennedy Portfolio",
    title: "Kennedy — AI Engineer & Designer",
    description:
      "Portfolio of Kennedy — AI Engineer, Designer, and Frontend Developer crafting intelligent, elegant experiences.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Kennedy — AI Engineer & Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kennedy — AI Engineer & Designer",
    description:
      "Portfolio of Kennedy — AI Engineer, Designer, and Frontend Developer crafting intelligent, elegant experiences.",
    images: ["/og.png"],
  },
  alternates: {
    canonical: "https://example.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased min-h-dvh bg-background text-foreground`}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-foreground focus:text-background focus:rounded px-3 py-2">Skip to content</a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Kennedy',
              url: 'https://example.com',
              jobTitle: 'AI Engineer, Designer, Frontend Developer',
              sameAs: [
                'https://github.com/kawacukennedy',
                'https://x.com/Arnaud_Kennedy',
                'https://www.instagram.com/kawacu_kennedy/',
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
