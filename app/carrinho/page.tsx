"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/data";
import styles from "./page.module.css";

export default function CarrinhoPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart();
  const shipping = totalPrice >= 299 ? 0 : 24.90;
  const total = totalPrice + shipping;

  if (items.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </div>
          <h2>Seu carrinho esta vazio</h2>
          <p>Adicione produtos incriveis a sua sacola!</p>
          <Link href="/produtos" className={styles.emptyBtn}>
            Ver Produtos
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href="/">Inicio</Link>
        <span>/</span>
        <span>Carrinho</span>
      </div>
      <h1 className={styles.pageTitle}>
        Carrinho ({totalItems} {totalItems === 1 ? "item" : "itens"})
      </h1>

      <div className={styles.layout}>
        <div className={styles.items}>
          {items.map((item) => (
            <div key={`${item.product.id}-${item.size}-${item.color}`} className={styles.item}>
              <div className={styles.itemImage}>
                <Image src={item.product.image} alt={item.product.name} fill style={{ objectFit: "cover" }} />
              </div>

              <div className={styles.itemDetails}>
                <div className={styles.itemTop}>
                  <div>
                    <p className={styles.itemCategory}>{item.product.category}</p>
                    <h3 className={styles.itemName}>{item.product.name}</h3>
                    <p className={styles.itemMeta}>
                      Tamanho: {item.size} &middot; Cor: {item.color}
                    </p>
                  </div>
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeItem(item.product.id, item.size, item.color)}
                    aria-label="Remover item"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                <div className={styles.itemBottom}>
                  <div className={styles.quantity}>
                    <button
                      className={styles.qtyBtn}
                      onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className={styles.qtyValue}>{item.quantity}</span>
                    <button
                      className={styles.qtyBtn}
                      onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <span className={styles.itemPrice}>
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.summary}>
          <h2 className={styles.summaryTitle}>Resumo do Pedido</h2>

          <div className={styles.summaryRow}>
            <span>Subtotal ({totalItems} itens)</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Frete</span>
            <span>{shipping === 0 ? "Gratis" : formatPrice(shipping)}</span>
          </div>
          {shipping > 0 && (
            <div className={styles.summaryRow}>
              <span style={{ fontSize: "0.78rem", color: "var(--color-success)" }}>
                Frete gratis a partir de R$ 299
              </span>
              <span></span>
            </div>
          )}

          <hr className={styles.summaryDivider} />

          <div className={styles.summaryTotal}>
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          <Link href="/pagamento">
            <button className={styles.checkoutBtn}>
              Finalizar Compra
            </button>
          </Link>
          <Link href="/produtos">
            <button className={styles.continueBtn}>
              Continuar Comprando
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
