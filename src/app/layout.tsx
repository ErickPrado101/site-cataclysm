import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "Cataclysm Games Lab",
    template: "%s | Cataclysm Games Lab",
  },
  description: "Estúdio de games com foco em qualidade, modernidade e excelência técnica.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Cataclysm Games Lab",
    description: "Estúdio de games com foco em qualidade, modernidade e excelência técnica.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-dvh`}
      >
        {children}
      </body>
    </html>
  );
}
