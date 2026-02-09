import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NatuClean - Produtos de Limpeza Profissional",
  description: "Tudo para cuidar da sua casa com eficiência e confiança",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
