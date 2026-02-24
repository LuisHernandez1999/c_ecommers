"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/data";
import styles from "./page.module.css";

export default function PagamentoPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<"card" | "pix" | "boleto">("card");
  const [success, setSuccess] = useState(false);

  const shipping = totalPrice >= 299 ? 0 : 24.90;
  const total = totalPrice + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    clearCart();
  };

  if (items.length === 0 && !success) {
    return (
      <div className={styles.page}>
        <div style={{ textAlign: "center", padding: "80px 20px" }}>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", marginBottom: 12 }}>
            Nenhum item para pagamento
          </h2>
          <p style={{ color: "var(--color-text-light)", marginBottom: 32 }}>
            Adicione produtos ao carrinho primeiro.
          </p>
          <Link href="/produtos" className={styles.successBtn}>Ver Produtos</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {success && (
        <div className={styles.successOverlay}>
          <div className={styles.successModal}>
            <div className={styles.successIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2>Pedido Confirmado!</h2>
            <p>
              Obrigada pela sua compra! Voce recebera um e-mail com os detalhes
              do seu pedido e informacoes de rastreamento.
            </p>
            <Link href="/" className={styles.successBtn}>
              Voltar ao Inicio
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      )}

      <div className={styles.breadcrumb}>
        <Link href="/">Inicio</Link>
        <span>/</span>
        <Link href="/carrinho">Carrinho</Link>
        <span>/</span>
        <span>Pagamento</span>
      </div>
      <h1 className={styles.pageTitle}>Finalizar Compra</h1>

      <form onSubmit={handleSubmit}>
        <div className={styles.layout}>
          <div>
            {/* Personal Info */}
            <div className={styles.formSection}>
              <h2 className={styles.formTitle}>Dados Pessoais</h2>
              <div className={styles.formGrid}>
                <div>
                  <label className={styles.label}>Nome</label>
                  <input className={styles.input} placeholder="Seu nome" required />
                </div>
                <div>
                  <label className={styles.label}>Sobrenome</label>
                  <input className={styles.input} placeholder="Seu sobrenome" required />
                </div>
                <div>
                  <label className={styles.label}>E-mail</label>
                  <input className={styles.input} type="email" placeholder="seu@email.com" required />
                </div>
                <div>
                  <label className={styles.label}>Telefone</label>
                  <input className={styles.input} placeholder="(11) 99999-9999" required />
                </div>
                <div>
                  <label className={styles.label}>CPF</label>
                  <input className={styles.input} placeholder="000.000.000-00" required />
                </div>
              </div>
            </div>

            {/* Address */}
            <div className={styles.formSection}>
              <h2 className={styles.formTitle}>Endereco de Entrega</h2>
              <div className={styles.formGrid}>
                <div>
                  <label className={styles.label}>CEP</label>
                  <input className={styles.input} placeholder="00000-000" required />
                </div>
                <div className={styles.fieldFull}>
                  <label className={styles.label}>Endereco</label>
                  <input className={styles.input} placeholder="Rua, Avenida..." required />
                </div>
                <div>
                  <label className={styles.label}>Numero</label>
                  <input className={styles.input} placeholder="123" required />
                </div>
                <div>
                  <label className={styles.label}>Complemento</label>
                  <input className={styles.input} placeholder="Apto, Bloco..." />
                </div>
                <div>
                  <label className={styles.label}>Bairro</label>
                  <input className={styles.input} placeholder="Seu bairro" required />
                </div>
                <div>
                  <label className={styles.label}>Cidade</label>
                  <input className={styles.input} placeholder="Sua cidade" required />
                </div>
                <div>
                  <label className={styles.label}>Estado</label>
                  <select className={styles.input} required>
                    <option value="">Selecione</option>
                    <option>SP</option>
                    <option>RJ</option>
                    <option>MG</option>
                    <option>RS</option>
                    <option>PR</option>
                    <option>SC</option>
                    <option>BA</option>
                    <option>PE</option>
                    <option>CE</option>
                    <option>GO</option>
                    <option>DF</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className={styles.formSection}>
              <h2 className={styles.formTitle}>Forma de Pagamento</h2>
              <div className={styles.paymentMethods}>
                <div
                  className={`${styles.paymentOption} ${paymentMethod === "card" ? styles.paymentOptionActive : ""}`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <div className={`${styles.radioCircle} ${paymentMethod === "card" ? styles.radioActive : ""}`} />
                  <div>
                    <div className={styles.paymentLabel}>Cartao de Credito</div>
                    <div className={styles.paymentDesc}>Parcele em ate 6x sem juros</div>
                  </div>
                </div>
                <div
                  className={`${styles.paymentOption} ${paymentMethod === "pix" ? styles.paymentOptionActive : ""}`}
                  onClick={() => setPaymentMethod("pix")}
                >
                  <div className={`${styles.radioCircle} ${paymentMethod === "pix" ? styles.radioActive : ""}`} />
                  <div>
                    <div className={styles.paymentLabel}>PIX</div>
                    <div className={styles.paymentDesc}>Aprovacao instantanea, 5% de desconto</div>
                  </div>
                </div>
                <div
                  className={`${styles.paymentOption} ${paymentMethod === "boleto" ? styles.paymentOptionActive : ""}`}
                  onClick={() => setPaymentMethod("boleto")}
                >
                  <div className={`${styles.radioCircle} ${paymentMethod === "boleto" ? styles.radioActive : ""}`} />
                  <div>
                    <div className={styles.paymentLabel}>Boleto Bancario</div>
                    <div className={styles.paymentDesc}>Vencimento em 3 dias uteis</div>
                  </div>
                </div>
              </div>

              {paymentMethod === "card" && (
                <div className={styles.cardFields}>
                  <div className={styles.formGrid}>
                    <div className={styles.fieldFull}>
                      <label className={styles.label}>Numero do Cartao</label>
                      <input className={styles.input} placeholder="0000 0000 0000 0000" required />
                    </div>
                    <div className={styles.fieldFull}>
                      <label className={styles.label}>Nome no Cartao</label>
                      <input className={styles.input} placeholder="Nome como esta no cartao" required />
                    </div>
                    <div>
                      <label className={styles.label}>Validade</label>
                      <input className={styles.input} placeholder="MM/AA" required />
                    </div>
                    <div>
                      <label className={styles.label}>CVV</label>
                      <input className={styles.input} placeholder="123" required />
                    </div>
                    <div>
                      <label className={styles.label}>Parcelas</label>
                      <select className={styles.input}>
                        <option>1x de {formatPrice(total)}</option>
                        <option>2x de {formatPrice(total / 2)}</option>
                        <option>3x de {formatPrice(total / 3)}</option>
                        <option>6x de {formatPrice(total / 6)}</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className={styles.orderSummary}>
            <h2 className={styles.orderTitle}>Seu Pedido</h2>

            <div className={styles.orderItems}>
              {items.map((item) => (
                <div key={`${item.product.id}-${item.size}-${item.color}`} className={styles.orderItem}>
                  <div className={styles.orderItemImage}>
                    <Image src={item.product.image} alt={item.product.name} fill style={{ objectFit: "cover" }} />
                  </div>
                  <div className={styles.orderItemInfo}>
                    <div className={styles.orderItemName}>{item.product.name}</div>
                    <div className={styles.orderItemMeta}>
                      {item.size} / {item.color} / Qtd: {item.quantity}
                    </div>
                  </div>
                  <div className={styles.orderItemPrice}>
                    {formatPrice(item.product.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Frete</span>
              <span>{shipping === 0 ? "Gratis" : formatPrice(shipping)}</span>
            </div>
            {paymentMethod === "pix" && (
              <div className={styles.summaryRow}>
                <span style={{ color: "var(--color-success)" }}>Desconto PIX (5%)</span>
                <span style={{ color: "var(--color-success)" }}>-{formatPrice(total * 0.05)}</span>
              </div>
            )}

            <hr className={styles.divider} />

            <div className={styles.totalRow}>
              <span>Total</span>
              <span>
                {formatPrice(paymentMethod === "pix" ? total * 0.95 : total)}
              </span>
            </div>

            <button type="submit" className={styles.payBtn}>
              {paymentMethod === "card" && "Pagar com Cartao"}
              {paymentMethod === "pix" && "Gerar QR Code PIX"}
              {paymentMethod === "boleto" && "Gerar Boleto"}
            </button>

            <div className={styles.secure}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              Pagamento seguro e criptografado
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
