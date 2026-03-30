import type { Metadata } from "next";
import { Andika } from "next/font/google";
import { Comic_Neue } from "next/font/google";
import "./globals.css";

const andika = Andika({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

const comicNeue = Comic_Neue({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LETROCA - Aprenda Sílabas",
  description: "Aplicativo educacional para aprender sílabas em português",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`antialiased ${andika.className} ${comicNeue.className}`}>{children}</body>
    </html>
  );
}
