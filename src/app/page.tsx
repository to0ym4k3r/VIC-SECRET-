"use client";

import { useState } from "react";
import Link from "next/link";

const HERO_IMAGE = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/60b5f3bd-08c7-457a-967f-e4848d07f810___334f546ef598f96858652c4839f918c3.jpg?width=750&aspect=true";
const PROMO_BW = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/8ff25006-0b4e-435b-80a7-e2fd40392aab___64cf31a3193ae579e7a9b96de3c0f9ed.jpg?width=750&aspect=true";
const PROMO_1 = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/99b95630-d487-4c05-8a77-e5822018d718___af81569921f88140873d590125121c8f.jpg?width=750&aspect=true";
const PROMO_2 = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/7c9ad017-e49f-42f3-89f9-d4166c64dbd9___b2d030489c06782783668b52bdea260e.jpg?width=750&aspect=true";

const BW_CATS = ["Sleep", "Bras & Bralettes", "Fine Fragrance", "Panties", "Mist y Lociones", "Ropa Casual"];

export default function Home() {
  return (
    <>
      <main>
        {/* Christmas / delivery message */}
        <div className="promo-bar" style={{ background: "var(--color-dark)", color: "var(--color-white)", textAlign: "center", padding: "0.5rem 1rem", fontSize: "0.85rem", fontFamily: "var(--font-primary)" }}>
          ¡Recibe tus regalos de Navidad a tiempo! Pide con Delivery hasta el 12 de diciembre, Pickit hasta el 14 de diciembre o retiro en tienda hasta el 16 de diciembre.
        </div>

        {/* Hero Black Weekend */}
        <section className="hero" aria-label="Black Weekend">
          <Link href="/black-friday" className="hero-link">
            <img src={HERO_IMAGE} alt="Black Weekend - Victoria's Secret" className="hero-img" />
          </Link>
        </section>

        {/* Black Weekend categories */}
        <section className="bw-categories" aria-label="Categorías Black Weekend">
          <div className="container bw-cat-grid">
            {BW_CATS.map((cat) => (
              <Link key={cat} href="/black-friday" className="bw-cat-btn">
                {cat}
              </Link>
            ))}
          </div>
        </section>

        {/* Promo banners */}
        <section className="promo-section" aria-label="Dulces Sueños en Satén">
          <div className="container">
            <Link href="/victorias-secret/black-weekend/pijamas-and-lingerie" className="promo-card-link">
              <article className="promo-card">
                <img src={PROMO_1} alt="Dulces Sueños en Satén" loading="lazy" className="promo-img" />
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
            <Link href="/black-friday/fine-fragrance" className="promo-card-link">
              <article className="promo-card">
                <img src={PROMO_2} alt="Bras de Temporada - Nuevo FlexFactor Balconette" loading="lazy" className="promo-img" />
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
            <Link href="/productos" className="cta-btn">
              Ver todos los productos
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
