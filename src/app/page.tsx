"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const HERO_IMAGES = [
  "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/d8f1a231-dcf6-4394-b05f-d573cd30519e___45ec8cae58ad597a73cf657a6ce95006.jpg?width=750&aspect=true",
  "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/72528097-905c-4caf-8ece-dcae4c3ce8c8___b8672e998a887c8156df5ea810f0c529.jpg?width=750&aspect=true",
  "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/586f2166-de43-466b-ac21-f5fe7cb22815___8d118473d0863f5c25604987a87efe55.jpg?width=750&aspect=true",
];

const PROMO_1 = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/574ce5d4-14a1-4e10-af3f-1a626bdeb783___d1f74aa2cb36484d549918d2574acd21.jpg?width=750&aspect=true";
const PROMO_2 = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/5b652589-d1d7-4178-af34-ddb6bb85d7a7___131218b020443db723dd998ab8a6a3dc.jpg?width=750&aspect=true";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <main>
        <section className="hero" aria-label="Banner principal">
          <div className="carousel">
            <div className="carousel-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {HERO_IMAGES.map((src, i) => (
                <div className="carousel-slide" key={i}>
                  <Link href="/victorias-secret/lo-nuevo">
                    <img src={src} alt={`Victoria's Secret - Banner ${i + 1}`} loading={i === 0 ? "eager" : "lazy"} />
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

        <section className="promo-section" aria-label="Dulces Sueños en Satén">
          <div className="container">
            <Link href="/victorias-secret/satin" className="promo-card-link">
              <article className="promo-card">
                <img src={PROMO_1} alt="Dulces Sueños en Satén" loading="lazy" />
                <div className="promo-card__overlay">
                  <h2 className="promo-card__title">Dulces Sueños en Satén</h2>
                  <span className="promo-card__cta">Comprar ahora</span>
                </div>
              </article>
            </Link>
          </div>
        </section>

        <section className="promo-section" aria-label="Bras de Temporada">
          <div className="container">
            <Link href="/victorias-secret/vs-bras" className="promo-card-link">
              <article className="promo-card">
                <img src={PROMO_2} alt="Bras de Temporada - Nuevo FlexFactor Balconette" loading="lazy" />
                <div className="promo-card__overlay">
                  <h2 className="promo-card__title">Bras de Temporada</h2>
                  <p>Nuevo FlexFactor Balconette</p>
                  <span className="promo-card__cta">Comprar ahora</span>
                </div>
              </article>
            </Link>
          </div>
        </section>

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
    </>
  );
}