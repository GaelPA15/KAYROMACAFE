"use client";
import Link from "next/link";
import { Instagram, Facebook, MapPin, ShoppingBag } from "lucide-react";
export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-inner">
      <div className="footer-brand">
        <img src="/kayroma-logo.png" alt="Kayroma Café" />
        <p>EL MEJOR CAFÉ ES EL QUE TOMAMOS JUNTOS</p>
      </div>
      <div className="footer-col">
        <h3>Kayroma Café</h3>
        <Link href="/ubicaciones">Nuestras sucursales</Link>
        <Link href="/menu">Menú de nuestras cafeterías</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/contacto">Contacto</Link>
      </div>
      <div className="footer-col">
        <h3>Compra en línea</h3>
        <a href="https://kayroma.mx/product-category/bebidas-y-postres/" target="_blank" rel="noreferrer">Bebidas y postres</a>
        <a href="https://kayroma.mx/product-category/productos/cafe-en-grano/" target="_blank" rel="noreferrer">Café en grano y molido</a>
        <Link href="/tienda">Ver tienda</Link>
      </div>
      <div className="footer-col">
        <h3>Síguenos</h3>
        <a href="https://www.instagram.com/kayromacafe/" target="_blank" rel="noreferrer"><Instagram size={17}/> Instagram</a>
        <a href="https://www.facebook.com/kayromacafe/" target="_blank" rel="noreferrer"><Facebook size={17}/> Facebook</a>
        <Link href="/ubicaciones"><MapPin size={17}/> Cómo llegar</Link>
      </div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Kayroma Café</span><span>Acapulco, Guerrero</span></div>
  </footer>;
}
