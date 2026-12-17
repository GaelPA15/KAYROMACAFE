import Link from "next/link";
import { ArrowUpRight, Coffee } from "lucide-react";
export default function MenuHub(){
 return <><section className="page-banner menu-banner"><div><span className="eyebrow eyebrow-gold">KAYROMA CAFÉ</span><h1>Menú de nuestras <em>cafeterías.</em></h1><p>Elige la sucursal que quieres visitar.</p></div></section><section className="branch-menu-wrap"><article className="branch-menu-card"><span className="eyebrow">SUCURSAL 01</span><Coffee size={36}/><h2>MENÚ KAYROMA<br/><em>COSTA AZUL</em></h2><Link className="button button-dark" href="/menu/costa-azul">Ver menú Costa Azul <ArrowUpRight size={16}/></Link></article><article className="branch-menu-card"><span className="eyebrow">SUCURSAL 02</span><Coffee size={36}/><h2>MENÚ KAYROMA<br/><em>CONDESA</em></h2><Link className="button button-dark" href="/menu/condesa">Ver menú Condesa <ArrowUpRight size={16}/></Link></article></section></>;
}
