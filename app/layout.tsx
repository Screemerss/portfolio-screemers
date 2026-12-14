import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AIChatbot from "@/components/AIChatbot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const descrizione =
  "Alessandro, sviluppatore full-stack: menu digitali per ristoranti, automazioni su misura e programmi gratuiti per PC e stampa 3D.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.screemers.it"),
  title: "Screemers Software · Menu digitali, automazioni e programmi gratuiti",
  description: descrizione,
  openGraph: {
    title: "Screemers Software",
    description: descrizione,
    url: "https://www.screemers.it",
    siteName: "Screemers Software",
    locale: "it_IT",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Screemers Software" }],
  },
  twitter: { card: "summary_large_image", title: "Screemers Software", description: descrizione, images: ["/og.jpg"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <AIChatbot />
      </body>
    </html>
  );
}
