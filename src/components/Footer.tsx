import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-grid">
        <div className="footer-col">
          <h3>Ayuda</h3>
          <ul>
            <li><Link href="/contacto">Contacto</Link></li>
            <li><Link href="/envios">Envíos</Link></li>
            <li><Link href="/devoluciones">Devoluciones</Link></li>
            <li><Link href="/preguntas-frecuentes">Preguntas frecuentes</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Tienda</h3>
          <ul>
            <li><Link href="/victorias-secret/lo-nuevo">Lo nuevo</Link></li>
            <li><Link href="/victorias-secret/vs-bras">Bras</Link></li>
            <li><Link href="/victorias-secret/vs-panties">Panties</Link></li>
            <li><Link href="/victorias-secret/regalos">Regalos</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Empresa</h3>
          <ul>
            <li><Link href="/nosotros">Nosotros</Link></li>
            <li><Link href="/tiendas">Tiendas</Link></li>
            <li><Link href="/trabaja-con-nosotros">Trabaja con nosotros</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Legal</h3>
          <ul>
            <li><Link href="/terminos">Términos y condiciones</Link></li>
            <li><Link href="/privacidad">Política de privacidad</Link></li>
            <li><Link href="/cookies">Política de cookies</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 Victoria's Secret Perú. Todos los derechos reservados. 🎄 Feliz Navidad
      </div>
    </footer>
  );
}
