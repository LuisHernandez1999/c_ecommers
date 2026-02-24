"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useAdmin } from "@/context/admin-context";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/data";
import styles from "./page.module.css";

const allCategories = ["Todos", "Vestidos", "Saias", "Blusas", "Conjuntos", "Blazers"];

type SortOption = "relevancia" | "menor" | "maior" | "nome";

export default function ProdutosPage() {
  const searchParams = useSearchParams();
  const categoriaParam = searchParams.get("categoria");

  const { products } = useAdmin();
  const { addItem } = useCart();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(categoriaParam || "Todos");
  const [sort, setSort] = useState<SortOption>("relevancia");

  const filtered = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "Todos") {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case "menor":
        result.sort((a, b) => a.price - b.price);
        break;
      case "maior":
        result.sort((a, b) => b.price - a.price);
        break;
      case "nome":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [products, activeCategory, search, sort]);

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className={styles.breadcrumb}>
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Produtos</span>
          {activeCategory !== "Todos" && (
            <>
              <span>/</span>
              <span>{activeCategory}</span>
            </>
          )}
        </div>
        <h1 className={styles.pageTitle}>
          {activeCategory === "Todos" ? "Todos os Produtos" : activeCategory}
        </h1>
        <p className={styles.pageCount}>
          {filtered.length} {filtered.length === 1 ? "produto encontrado" : "produtos encontrados"}
        </p>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Buscar produtos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.filters}>
          {allCategories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterBtnActive : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          className={styles.sortSelect}
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
        >
          <option value="relevancia">Relevancia</option>
          <option value="menor">Menor preco</option>
          <option value="maior">Maior preco</option>
          <option value="nome">Nome A-Z</option>
        </select>
      </div>

      <div className={styles.grid}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <h3>Nenhum produto encontrado</h3>
            <p>Tente buscar por outro termo ou categoria.</p>
          </div>
        ) : (
          filtered.map((product) => (
            <div key={product.id} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  style={{ objectFit: "cover" }}
                />
                <div className={styles.badges}>
                  {product.newArrival && <span className={styles.badgeNew}>Novo</span>}
                  {product.originalPrice && <span className={styles.badgeSale}>Oferta</span>}
                </div>
                <div className={styles.quickAdd}>
                  <button
                    className={styles.addBtn}
                    onClick={() => addItem(product, product.sizes[0], product.colors[0])}
                  >
                    Adicionar ao Carrinho
                  </button>
                </div>
              </div>
              <div className={styles.info}>
                <p className={styles.category}>{product.category}</p>
                <h3 className={styles.name}>{product.name}</h3>
                <p className={styles.desc}>{product.description}</p>
                <div className={styles.pricing}>
                  <span className={styles.price}>{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className={styles.originalPrice}>{formatPrice(product.originalPrice)}</span>
                  )}
                </div>
                <div className={styles.sizes}>
                  {product.sizes.map((s) => (
                    <span key={s} className={styles.sizeTag}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
