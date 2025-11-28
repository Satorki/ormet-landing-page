import type { Metadata } from "next";
import { Montserrat, Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ormet - Precyzja i personalizacja",
  description: "Zrealizuj swoje pomysły na wyjątkowe prezenty z Ormet.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body
        className={`${cairo.variable} ${montserrat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
