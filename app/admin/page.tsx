"use client";

import { useState } from "react";
import Image from "next/image";
import { useAdmin } from "@/context/admin-context";
import { formatPrice, type Product } from "@/lib/data";
import styles from "./page.module.css";

const salesData = [
  { month: "Jan", value: 12400 },
  { month: "Fev", value: 15800 },
  { month: "Mar", value: 13200 },
  { month: "Abr", value: 18900 },
  { month: "Mai", value: 21500 },
  { month: "Jun", value: 19800 },
];

const categoryColors = ["#B8926A", "#96764E", "#D4A574", "#7A6E64", "#5A8C5A"];

export default function AdminPage() {
  const { products, addProduct, removeProduct } = useAdmin();
  const [activeTab, setActiveTab] = useState<"analytics" | "products">("analytics");
  const [showModal, setShowModal] = useState(false);
  const [searchTable, setSearchTable] = useState("");

  const maxSale = Math.max(...salesData.map((d) => d.value));

  const categoryBreakdown = products.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});
  const totalProducts = products.length;
  const catEntries = Object.entries(categoryBreakdown).sort((a, b) => b[1] - a[1]);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTable.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTable.toLowerCase())
  );

  const handleAddProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newProduct: Product = {
      id: Date.now().toString(),
      name: fd.get("name") as string,
      price: parseFloat(fd.get("price") as string),
      originalPrice: fd.get("originalPrice") ? parseFloat(fd.get("originalPrice") as string) : undefined,
      image: "/images/product-1.jpg",
      category: fd.get("category") as string,
      description: fd.get("description") as string,
      sizes: (fd.getAll("sizes") as string[]),
      colors: (fd.get("colors") as string).split(",").map((c) => c.trim()),
      featured: fd.get("featured") === "on",
      newArrival: fd.get("newArrival") === "on",
    };
    addProduct(newProduct);
    setShowModal(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Painel Admin</h1>
          <p className={styles.pageSubtitle}>Gerencie seus produtos e acompanhe as analises da loja.</p>
        </div>
        <button className={styles.addBtn} onClick={() => setShowModal(true)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Novo Produto
        </button>
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === "analytics" ? styles.tabActive : ""}`}
          onClick={() => setActiveTab("analytics")}
        >
          Analises
        </button>
        <button
          className={`${styles.tab} ${activeTab === "products" ? styles.tabActive : ""}`}
          onClick={() => setActiveTab("products")}
        >
          Produtos ({products.length})
        </button>
      </div>

      {activeTab === "analytics" && (
        <>
          {/* Stats */}
          <div className={styles.stats}>
            <div className={styles.statCard}>
              <div className={styles.statHeader}>
                <span className={styles.statLabel}>Receita Total</span>
                <div className={styles.statIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="1" x2="12" y2="23" />
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </div>
              </div>
              <div className={styles.statValue}>R$ 101.600</div>
              <span className={`${styles.statChange} ${styles.statUp}`}>+12.5% vs mes anterior</span>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statHeader}>
                <span className={styles.statLabel}>Pedidos</span>
                <div className={styles.statIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
              </div>
              <div className={styles.statValue}>384</div>
              <span className={`${styles.statChange} ${styles.statUp}`}>+8.2% vs mes anterior</span>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statHeader}>
                <span className={styles.statLabel}>Produtos Ativos</span>
                <div className={styles.statIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </div>
              </div>
              <div className={styles.statValue}>{products.length}</div>
              <span className={`${styles.statChange} ${styles.statUp}`}>+2 esta semana</span>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statHeader}>
                <span className={styles.statLabel}>Taxa Conversao</span>
                <div className={styles.statIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                </div>
              </div>
              <div className={styles.statValue}>3.8%</div>
              <span className={`${styles.statChange} ${styles.statDown}`}>-0.3% vs mes anterior</span>
            </div>
          </div>

          {/* Charts */}
          <div className={styles.chartsGrid}>
            <div className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Vendas Mensais (R$)</h3>
              <div className={styles.barChart}>
                {salesData.map((d) => (
                  <div key={d.month} className={styles.barItem}>
                    <span className={styles.barValue}>
                      {(d.value / 1000).toFixed(1)}k
                    </span>
                    <div
                      className={styles.bar}
                      style={{ height: `${(d.value / maxSale) * 100}%` }}
                    />
                    <span className={styles.barLabel}>{d.month}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Produtos por Categoria</h3>
              <div className={styles.categoryList}>
                {catEntries.map(([name, count], i) => (
                  <div key={name} className={styles.categoryRow}>
                    <div
                      className={styles.categoryDot}
                      style={{ background: categoryColors[i % categoryColors.length] }}
                    />
                    <div className={styles.categoryInfo}>
                      <div className={styles.categoryRowName}>{name}</div>
                      <div className={styles.categoryBar}>
                        <div
                          className={styles.categoryBarFill}
                          style={{
                            width: `${(count / totalProducts) * 100}%`,
                            background: categoryColors[i % categoryColors.length],
                          }}
                        />
                      </div>
                    </div>
                    <span className={styles.categoryPerc}>
                      {Math.round((count / totalProducts) * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === "products" && (
        <div className={styles.tableWrap}>
          <div className={styles.tableHeader}>
            <h3 className={styles.tableTitle}>Lista de Produtos</h3>
            <input
              type="text"
              className={styles.tableSearch}
              placeholder="Buscar produto..."
              value={searchTable}
              onChange={(e) => setSearchTable(e.target.value)}
            />
          </div>

          <table className={styles.table}>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Categoria</th>
                <th>Preco</th>
                <th>Tamanhos</th>
                <th>Status</th>
                <th>Acoes</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className={styles.productCell}>
                      <div className={styles.productThumb}>
                        <Image src={product.image} alt={product.name} fill style={{ objectFit: "cover" }} />
                      </div>
                      <span className={styles.productCellName}>{product.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className={styles.categoryBadge}>{product.category}</span>
                  </td>
                  <td className={styles.priceCell}>{formatPrice(product.price)}</td>
                  <td style={{ fontSize: "0.85rem" }}>{product.sizes.join(", ")}</td>
                  <td>
                    <span
                      className={styles.categoryBadge}
                      style={{
                        background: product.newArrival ? "rgba(90, 140, 90, 0.1)" : "var(--color-bg-warm)",
                        color: product.newArrival ? "var(--color-success)" : "var(--color-text-light)",
                      }}
                    >
                      {product.newArrival ? "Novo" : "Ativo"}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionBtns}>
                      <button className={styles.actionBtn} aria-label="Editar">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                      <button
                        className={`${styles.actionBtn} ${styles.deleteBtn}`}
                        onClick={() => removeProduct(product.id)}
                        aria-label="Excluir"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Product Modal */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>Adicionar Produto</h2>
              <button className={styles.modalClose} onClick={() => setShowModal(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleAddProduct}>
              <div className={styles.modalGrid}>
                <div className={styles.modalFull}>
                  <label className={styles.modalLabel}>Nome do Produto</label>
                  <input name="name" className={styles.modalInput} placeholder="Ex: Vestido Longo Floral" required />
                </div>
                <div>
                  <label className={styles.modalLabel}>Preco (R$)</label>
                  <input name="price" type="number" step="0.01" className={styles.modalInput} placeholder="189.90" required />
                </div>
                <div>
                  <label className={styles.modalLabel}>Preco Original (R$)</label>
                  <input name="originalPrice" type="number" step="0.01" className={styles.modalInput} placeholder="249.90 (opcional)" />
                </div>
                <div>
                  <label className={styles.modalLabel}>Categoria</label>
                  <select name="category" className={styles.modalInput} required>
                    <option value="">Selecione</option>
                    <option>Vestidos</option>
                    <option>Saias</option>
                    <option>Blusas</option>
                    <option>Conjuntos</option>
                    <option>Blazers</option>
                  </select>
                </div>
                <div>
                  <label className={styles.modalLabel}>Cores (separadas por virgula)</label>
                  <input name="colors" className={styles.modalInput} placeholder="Bege, Rosa" required />
                </div>
                <div className={styles.modalFull}>
                  <label className={styles.modalLabel}>Descricao</label>
                  <textarea name="description" className={styles.modalTextarea} placeholder="Descreva o produto..." required />
                </div>
                <div className={styles.modalFull}>
                  <label className={styles.modalLabel}>Tamanhos</label>
                  <div className={styles.checkboxGroup}>
                    {["PP", "P", "M", "G", "GG", "XG"].map((size) => (
                      <label key={size} className={styles.checkboxLabel}>
                        <input type="checkbox" name="sizes" value={size} />
                        {size}
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className={styles.checkboxLabel}>
                    <input type="checkbox" name="featured" />
                    Destaque
                  </label>
                </div>
                <div>
                  <label className={styles.checkboxLabel}>
                    <input type="checkbox" name="newArrival" />
                    Novidade
                  </label>
                </div>
              </div>

              <div className={styles.modalActions}>
                <button type="button" className={styles.cancelBtn} onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className={styles.saveBtn}>
                  Adicionar Produto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
