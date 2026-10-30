import type { Metadata, Viewport } from "next";
import { Geist_Mono, Jost } from "next/font/google";
import "./globals.css";

// Jost: free geometric sans in the spirit of Futura, the typical Bauhaus-era typeface.
const jost = Jost({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "KI-Assistent von Hotel Rennschuh, Göttingen (Prototyp) · AI assistant of Hotel Rennschuh, Göttingen (prototype)";

export const metadata: Metadata = {
  title: "Hotel Rennschuh – Chat",
  description,
  // Link preview (WhatsApp, LinkedIn, …) in both languages: German first, English second.
  openGraph: {
    type: "website",
    siteName: "Hotel Rennschuh",
    title: "Hotel Rennschuh – Chat",
    description,
    locale: "de_DE",
    alternateLocale: ["en_GB"],
  },
  // Prototype: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#730c03",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${jost.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
