"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const LOGO_VS = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/854abfb0-7a0e-4d2f-9463-ed351640f350___4daeb6a89f47fc83c7c03ad62d50df44.svg";
const LOGO_PINK = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/d201cb6a-e1b6-47b4-92e9-a92b57704172___d81a664bc5f356d5828569a3d10cb16d.svg";
const ICON_GIFT = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/50315c73-2067-4ea9-96c5-ee85e4510219___6660b63229aeb1cd05407d94c40d5071.png";
const ICON_ACCOUNT = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/b03f64bb-60fc-47a3-90f0-8ab153d4c204___fb0c558b81e203d9cf3b87c036ac0c3e.svg";
const ICON_WISHLIST = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/5d75c15d-04b2-46b3-a93d-c5a4074aeb1b___65a75b4e481d4c99ba3447b777a8f032.svg";
const WA_ICON = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/fe498683-d758-4d4f-893f-efbb4892bb36___72869ca09489bcac3af7253e4f3fc82f.png";

const HERO_IMAGES = [
  "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/d8f1a231-dcf6-4394-b05f-d573cd30519e___45ec8cae58ad597a73cf657a6ce95006.jpg?width=750&aspect=true",
  "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/72528097-905c-4caf-8ece-dcae4c3ce8c8___b8672e998a887c8156df5ea810f0c529.jpg?width=750&aspect=true",
  "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/586f2166-de43-466b-ac21-f5fe7cb22815___8d118473d0863f5c25604987a87efe55.jpg?width=750&aspect=true",
];

const PROMO_1 = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/574ce5d4-14a1-4e10-af3f-1a626bdeb783___d1f74aa2cb36484d549918d2574acd21.jpg?width=750&aspect=true";
const PROMO_2 = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/5b652589-d1d7-4178-af34-ddb6bb85d7a7___131218b020443db723dd998ab8a6a3dc.jpg?width=750&aspect=true";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Promo bar */}
      <div className="promo-bar" role="banner">
        Envío Gratis, Cupón: ENVIOGRATIS, Válido del 1 al 29 de noviembre 2026.{" "}
        <Link href="/ofertas">VER OFERTAS</Link>
      </div>

      {/* Header */}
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
            <li className="nav-item">
              <Link className="nav-link" href="/victorias-secret/vs-bras">BRAS</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/victorias-secret/vs-panties">PANTIES</Link>
            </li>
            <li className="nav-item"><Link className="nav-link nav-link--pink" href="/pink">PINK</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/tarjetas-regalo">Tarjetas Regalo</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/buscar">Buscar</Link></li>
          </ul>
        </nav>
      </header>

      <main>
        {/* Hero carousel */}
        <section className="hero" aria-label="Banner principal">
          <div className="carousel">
            <div className="carousel-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {HERO_IMAGES.map((src, i) => (
                <div className="carousel-slide" key={i}>
                  <Link href="/victorias-secret/lo-nuevo">
                    <img src={src} alt={`Victoria's Secret — Banner ${i + 1}`} loading={i === 0 ? "eager" : "lazy"} />
                  </Link>
                </div>
              ))}
            </div>
            <button className="carousel-btn carousel-btn--prev" aria-label="Anterior" onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <button className="carousel-btn carousel-btn--next" aria-label="Siguiente" onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
            <div className="carousel-dots" role="tablist" aria-label="Diapositivas">
              {HERO_IMAGES.map((_, i) => (
                <button key={i} className={`carousel-dot ${i === currentSlide ? "active" : ""}`} role="tab" aria-selected={i === currentSlide} aria-label={`Diapositiva ${i + 1}`} onClick={() => setCurrentSlide(i)} />
              ))}
            </div>
          </div>
        </section>

        {/* Promo section 1 */}
        <section className="promo-section" aria-label="Dulces Sueños en Satín">
          <div className="container">
            <Link href="/victorias-secret/satin" className="promo-card-link">
              <article className="promo-card">
                <img src={PROMO_1} alt="Dulces Sueños en Satín" loading="lazy" />
                <div className="promo-card__overlay">
                  <h2 className="promo-card__title">Dulces Sueños en Satín</h2>
                  <span className="promo-card__cta">Comprar ahora</span>
                </div>
              </article>
            </Link>
          </div>
        </section>

        {/* Promo section 2 */}
        <section className="promo-section" aria-label="Bras de Temporada">
          <div className="container">
            <Link href="/victorias-secret/vs-bras" className="promo-card-link">
              <article className="promo-card">
                <img src={PROMO_2} alt="Bras de Temporada — Nuevo FlexFactor Balconette" loading="lazy" />
                <div className="promo-card__overlay">
                  <h2 className="promo-card__title">Bras de Temporada</h2>
                  <p>Nuevo FlexFactor Balconette</p>
                  <span className="promo-card__cta">Comprar ahora</span>
                </div>
              </article>
            </Link>
          </div>
        </section>

        {/* CTA to product listing */}
        <section className="promo-section" aria-label="Explorar productos">
          <div className="container" style={{ textAlign: "center", padding: "2rem 0" }}>
            <h2 style={{ fontFamily: "var(--font-primary)", fontSize: "1.5rem", marginBottom: "1rem", color: "var(--color-dark)" }}>
              Explora Nuestros Productos
            </h2>
            <Link href="/productos" style={{ display: "inline-block", padding: "0.75rem 2rem", background: "var(--color-dark)", color: "var(--color-white)", fontFamily: "var(--font-primary)", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", borderRadius: "var(--radius-md)" }}>
              Ver todos los productos
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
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
          © 2026 Victoria&apos;s Secret Perú. Todos los derechos reservados.
        </div>
      </footer>

      {/* WhatsApp floating button */}
      <a className="whatsapp-btn" href="https://wa.me/51932471962?text=Hola%2C%20vengo%20desde%20la%20tienda%20online%20y%20quiero%20ayuda" target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp">
        <img src={WA_ICON} alt="WhatsApp" />
      </a>
    </>
  );
}