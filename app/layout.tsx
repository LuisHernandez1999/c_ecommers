import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { CartProvider } from "@/context/cart-context";
import { AdminProvider } from "@/context/admin-context";
import Header from "@/components/header";
import Footer from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Graca Moda - Moda Evangelica Elegante",
  description:
    "Loja de moda evangelica com vestidos, saias, blusas e conjuntos elegantes. Vista-se com graca e estilo.",
};

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <AdminProvider>
          <CartProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </CartProvider>
        </AdminProvider>
        <Analytics />
      </body>
    </html>
  );
}
