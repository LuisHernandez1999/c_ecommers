"use client";

import Link from "next/link";
import Image from "next/image";
import { useAdmin } from "@/context/admin-context";
import { useCart } from "@/context/cart-context";
import { categories, formatPrice } from "@/lib/data";
import styles from "./page.module.css";

export default function HomePage() {
  const { products } = useAdmin();
  const { addItem } = useCart();
  const featured = products.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <Image
          src="/images/hero.jpg"
          alt="Moda evangelica elegante"
          fill
          priority
          className={styles.heroImage}
          style={{ objectFit: "cover" }}
        />
        <div className={styles.heroOverlay}>
          <span className={styles.heroTag}>Nova Colecao 2026</span>
          <h1 className={styles.heroTitle}>
            Elegancia que reflete sua fe
          </h1>
          <p className={styles.heroSubtitle}>
            Descubra pecas exclusivas que unem modestia, conforto e
            sofisticacao para todas as ocasioes da sua vida.
          </p>
          <div className={styles.heroActions}>
            <Link href="/produtos" className={styles.btnPrimary}>
              Ver Colecao
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/produtos?categoria=Vestidos" className={styles.btnOutline}>
              Vestidos
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionTag}>Explore</p>
            <h2 className={styles.sectionTitle}>Categorias</h2>
          </div>
          <Link href="/produtos" className={styles.sectionLink}>
            Ver todas
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className={styles.categories}>
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/produtos?categoria=${cat.name}`}
              className={styles.categoryCard}
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                style={{ objectFit: "cover" }}
              />
              <div className={styles.categoryOverlay}>
                <h3 className={styles.categoryName}>{cat.name}</h3>
                <span className={styles.categoryCount}>
                  {cat.count} produtos
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.section} style={{ paddingTop: 0 }}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionTag}>Destaques</p>
            <h2 className={styles.sectionTitle}>Mais Vendidos</h2>
          </div>
          <Link href="/produtos" className={styles.sectionLink}>
            Ver todos
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className={styles.productsGrid}>
          {featured.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.productImageWrap}>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  style={{ objectFit: "cover" }}
                />
                <div className={styles.productBadge}>
                  {product.newArrival && (
                    <span className={styles.badgeNew}>Novo</span>
                  )}
                  {product.originalPrice && (
                    <span className={styles.badgeSale}>Oferta</span>
                  )}
                </div>
                <div className={styles.productQuickAdd}>
                  <button
                    className={styles.quickAddBtn}
                    onClick={() =>
                      addItem(product, product.sizes[0], product.colors[0])
                    }
                  >
                    Adicionar ao Carrinho
                  </button>
                </div>
              </div>
              <Link href={`/produtos`} className={styles.productInfo}>
                <p className={styles.productCategory}>{product.category}</p>
                <h3 className={styles.productName}>{product.name}</h3>
                <div className={styles.productPricing}>
                  <span className={styles.productPrice}>
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className={styles.productOriginalPrice}>
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Banner */}
      <section className={styles.section} style={{ paddingTop: 0 }}>
        <div className={styles.banner}>
          <div className={styles.bannerContent}>
            <h2>Vista-se com proposito</h2>
            <p>
              Cada peca da nossa colecao foi cuidadosamente selecionada para
              mulheres que valorizam elegancia, modestia e qualidade. Encontre
              seu estilo com Graca Moda.
            </p>
          </div>
          <Link href="/produtos" className={styles.bannerBtn}>
            Explorar Colecao
          </Link>
        </div>
      </section>

      {/* Values */}
      <section className={`${styles.section} ${styles.values}`}>
        <div className={styles.valueCard}>
          <div className={styles.valueIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </div>
          <h3>Feito com Amor</h3>
          <p>Cada peca e selecionada com carinho, pensando no conforto e estilo de cada mulher.</p>
        </div>

        <div className={styles.valueCard}>
          <div className={styles.valueIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="3" width="15" height="13" />
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
          </div>
          <h3>Entrega Rapida</h3>
          <p>Enviamos para todo o Brasil com rapidez e seguranca. Frete gratis acima de R$ 299.</p>
        </div>

        <div className={styles.valueCard}>
          <div className={styles.valueIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 12 20 22 4 22 4 12" />
              <rect x="2" y="7" width="20" height="5" />
              <line x1="12" y1="22" x2="12" y2="7" />
              <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
              <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
            </svg>
          </div>
          <h3>Troca Facil</h3>
          <p>Nao ficou perfeito? Troque sem complicacao em ate 30 dias apos a compra.</p>
        </div>
      </section>
    </>
  );
}
