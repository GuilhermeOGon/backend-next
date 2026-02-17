import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teste Next Backend",
  description: "Estudo sobre o desenvolvimento do backend usando apenas Next.js",
};

export default function RootLayout({children,}:Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="pt">
      <body>
        {children}

      </body>
    </html>
  );
}
