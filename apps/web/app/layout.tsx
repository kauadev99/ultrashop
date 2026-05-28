import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UltraShop",
  description: "Marketplace premium, moderno e escalável."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
