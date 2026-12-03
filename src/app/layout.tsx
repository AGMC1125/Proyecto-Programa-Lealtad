import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DialogosProvider } from "@/components/ui/dialogos/DialogosProvider";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Programa de lealtad",
  description: "Puntos, niveles y recompensas para clientes de la tienda en línea",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full font-sans"><DialogosProvider>{children}</DialogosProvider></body>
    </html>
  );
}
