import Link from "next/link";
import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <h3>Graca Moda</h3>
          <p>
            Moda evangelica com elegancia e proposito. Vista-se com graca
            e estilo para todas as ocasioes da sua vida.
          </p>
        </div>

        <div className={styles.column}>
          <h4>Categorias</h4>
          <ul>
            <li><Link href="/produtos?categoria=Vestidos">Vestidos</Link></li>
            <li><Link href="/produtos?categoria=Saias">Saias</Link></li>
            <li><Link href="/produtos?categoria=Blusas">Blusas</Link></li>
            <li><Link href="/produtos?categoria=Conjuntos">Conjuntos</Link></li>
            <li><Link href="/produtos?categoria=Blazers">Blazers</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h4>Institucional</h4>
          <ul>
            <li><Link href="/">Sobre nos</Link></li>
            <li><Link href="/">Politica de troca</Link></li>
            <li><Link href="/">Termos de uso</Link></li>
            <li><Link href="/">Privacidade</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h4>Contato</h4>
          <ul>
            <li><a href="mailto:contato@gracamoda.com.br">contato@gracamoda.com.br</a></li>
            <li><a href="tel:+5511999999999">(11) 99999-9999</a></li>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">WhatsApp</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>2026 Graca Moda. Todos os direitos reservados.</span>
        <span>Feito com fe e dedicacao</span>
      </div>
    </footer>
  );
}
