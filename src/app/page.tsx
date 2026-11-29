"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const HERO_IMAGE = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/60b5f3bd-08c7-457a-967f-e4848d07f810___334f546ef598f96858652c4839f918c3.jpg?width=750&aspect=true";
const BW_CATS = [
  { label: "Sleep", href: "/victorias-secret/black-weekend/pijamas-and-lingerie" },
  { label: "Bras & Bralettes", href: "/black-friday/victorias-secret/bras-y-bralettes" },
  { label: "Fine Fragrance", href: "/black-friday/fine-fragrance" },
  { label: "Panties", href: "/black-friday/panties" },
  { label: "Mist y Lociones", href: "/black-friday/mists-y-lociones" },
  { label: "Ropa Casual", href: "/victorias-secret/black-weekend/apparel" },
  { label: "Ver Todo", href: "/black-friday" },
];
const PANTIES_BANNER = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/8ff25006-0b4e-435b-80a7-e2fd40392aab___64cf31a3193ae579e7a9b96de3c0f9ed.jpg?width=750&aspect=true";
const PROMO_1 = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/99b95630-d487-4c05-8a77-e5822018d718___af81569921f88140873d590125121c8f.jpg?width=750&aspect=true";
const PROMO_2 = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/7c9ad017-e49f-42f3-89f9-d4166c64dbd9___b2d030489c06782783668b52bdea260e.jpg?width=750&aspect=true";

function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

export default function Home() {
  const hero = useInView();
  const bw = useInView();
  const panties = useInView();
  const promos = useInView();

  return (
    <>
      <main>
        {/* Christmas / delivery message */}
        <div className="promo-bar">
          ¡Recibe tus regalos de Navidad a tiempo! Pide con Delivery hasta el 12 de diciembre, Pickit hasta el 14 de diciembre o retiro en tienda hasta el 16 de diciembre.
        </div>

        {/* Hero Black Weekend with overlay categories */}
        <section className="hero" aria-label="Black Weekend" ref={hero.ref} style={{ opacity: hero.visible ? 1 : 0, transform: hero.visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.8s ease, transform 0.8s ease" }}>
          <div className="hero-media">
            <img src={HERO_IMAGE} alt="Black Weekend - Victoria's Secret" className="hero-img" loading="eager" decoding="async" />
          </div>
          <div className="hero-overlay">
            <div className="hero-cats">
              {BW_CATS.map((c) => (
                <Link key={c.label} href={c.href} className="hero-cat-btn">{c.label}</Link>
              ))}
            </div>
          </div>
        </section>

        {/* Panties banner */}
        <section className="promo-section panties-banner" aria-label="Panties Black Weekend" ref={panties.ref} style={{ opacity: panties.visible ? 1 : 0, transform: panties.visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s" }}>
          <Link href="/black-friday/panties" className="promo-card-link">
            <img src={PANTIES_BANNER} alt="Panties" className="promo-img-full" loading="lazy" decoding="async" />
          </Link>
        </section>

        {/* Two promos side by side */}
        <section className="promo-row" aria-label="Promociones" ref={promos.ref} style={{ opacity: promos.visible ? 1 : 0, transform: promos.visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s" }}>
          <div className="container promo-row-inner">
            <Link href="/victorias-secret/black-weekend/pijamas-and-lingerie" className="promo-half">
              <img src={PROMO_1} alt="Dulces Sueños en Satén" loading="lazy" decoding="async" />
              <div className="promo-half__overlay">
                <h2>Dulces Sueños en Satén</h2>
                <span>Comprar ahora</span>
              </div>
            </Link>
            <Link href="/black-friday/fine-fragrance" className="promo-half">
              <img src={PROMO_2} alt="Bras de Temporada - Nuevo FlexFactor Balconette" loading="lazy" decoding="async" />
              <div className="promo-half__overlay">
                <h2>Bras de Temporada</h2>
                <p>Nuevo FlexFactor Balconette</p>
                <span>Comprar ahora</span>
              </div>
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
