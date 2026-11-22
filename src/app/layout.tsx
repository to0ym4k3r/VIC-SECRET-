import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Victoria's Secret Perú — Tienda en Línea",
  description: "Compra lencería, fragancias, pijamas, bolsos y accesorios en Victoria's Secret Perú.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link
          rel="icon"
          href="https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/854abfb0-7a0e-4d2f-9463-ed351640f350___4daeb6a89f47fc83c7c03ad62d50df44.svg"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}