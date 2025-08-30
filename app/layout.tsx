// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import CookieBanner from "../components/cookies/CookieBanner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aula CEIP",
  description: "Portal de comunicación para la comunidad educativa del centro.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.className}>
      <body className="min-h-screen flex flex-col bg-white">
        <Header />

        <main className="flex-1">{children}</main>

        <Footer />

        {/* Banner de cookies fijo, por encima del footer */}
        <CookieBanner />
      </body>
    </html>
  );
}
