import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Фонбет × Кубок России — концепты",
  description: "Два интерактивных концепта промомеханики Кубка России.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
