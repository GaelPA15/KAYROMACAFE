"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";

const links = [
  ["Inicio", "/"],
  ["Menú de nuestras cafeterías", "/menu"],
  ["Tienda", "/tienda"],
  ["Blog", "/blog"],
  ["Nosotros", "/nosotros"],
  ["Contacto", "/contacto"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link href="/" className="brand" aria-label="Kayroma Café, inicio">
          <img src="/kayroma-logo.png" alt="Kayroma Café" />
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Abrir menú">
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "main-nav is-open" : "main-nav"}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link className="cart-link" href="/tienda" onClick={() => setOpen(false)}>
            <ShoppingCart size={16} /> Tienda en línea
          </Link>
        </nav>
      </div>
    </header>
  );
}
