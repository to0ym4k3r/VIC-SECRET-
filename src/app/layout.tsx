import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Victoria's Secret Perú - Tienda en Línea",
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
      <body>
        <div className="snow" aria-hidden="true" />
        <Header />
        <main>{children}</main>
        <Footer />
        <a className="whatsapp-btn" href="https://wa.me/51932471962?text=Hola%2C%20vengo%20desde%20la%20tienda%20online%20y%20quiero%20ayuda" target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp">
          <img src="https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/fe498683-d758-4d4f-893f-efbb4892bb36___72869ca09489bcac3af7253e4f3fc82f.png" alt="WhatsApp" />
        </a>
      </body>
    </html>
  );
}
