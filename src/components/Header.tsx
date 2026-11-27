"use client";

import { useState } from "react";
import Link from "next/link";

const LOGO_VS = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/854abfb0-7a0e-4d2f-9463-ed351640f350___4daeb6a89f47fc83c7c03ad62d50df44.svg";
const LOGO_PINK = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/d201cb6a-e1b6-47b4-92e9-a92b57704172___d81a664bc5f356d5828569a3d10cb16d.svg";
const ICON_GIFT = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/50315c73-2067-4ea9-96c5-ee85e4510219___6660b63229aeb1cd05407d94c40d5071.png";
const ICON_ACCOUNT = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/b03f64bb-60fc-47a3-90f0-8ab153d4c204___fb0c558b81e203d9cf3b87c036ac0c3e.svg";
const ICON_WISHLIST = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/5d75c15d-04b2-46b3-a93d-c5a4074aeb1b___65a75b4e481d4c99ba3447b777a8f032.svg";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="promo-bar" role="banner">
        Envío Gratis por Navidad 🎄 Cupón: NAVIDAD2026, Válido del 1 al 24 de diciembre 2026.{" "}
        <Link href="/ofertas">VER OFERTAS</Link>
      </div>

      <header className="site-header">
        <div className="header-top">
          <button
            className="menu-toggle"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div className="brand-logos">
            <Link href="/" aria-label="Victoria's Secret inicio">
              <img src={LOGO_VS} alt="Victoria's Secret" />
            </Link>
            <Link href="/pink" aria-label="PINK">
              <img src={LOGO_PINK} alt="PINK" />
            </Link>
          </div>
          <div className="header-icons">
            <Link href="/tarjetas-regalo" aria-label="Tarjetas regalo">
              <img src={ICON_GIFT} alt="Tarjetas regalo" />
            </Link>
            <Link href="/cuenta" aria-label="Mi cuenta">
              <img src={ICON_ACCOUNT} alt="Cuenta" />
            </Link>
            <Link href="/wishlist" aria-label="Lista de deseos">
              <img src={ICON_WISHLIST} alt="Wishlist" />
            </Link>
          </div>
        </div>

        <nav className={`site-nav ${menuOpen ? "open" : ""}`} id="site-nav" aria-label="Navegación principal">
          <ul className="nav-list">
            <li className="nav-item"><Link className="nav-link" href="/victorias-secret/lo-nuevo">¡LO NUEVO!</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/victorias-secret/vs-icon-shoppe">VS Icon Shoppe</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/victorias-secret/regalos">REGALOS</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/victorias-secret/vs-bras">BRAS</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/victorias-secret/vs-panties">PANTIES</Link></li>
            <li className="nav-item"><Link className="nav-link nav-link--pink" href="/pink">PINK</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/tarjetas-regalo">Tarjetas Regalo</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/buscar">Buscar</Link></li>
          </ul>
        </nav>
      </header>
    </>
  );
}