import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function Nosotros() {
 return <><section className="page-banner about-banner"><div><span className="eyebrow eyebrow-gold">KAYROMA CAFÉ</span><h1>Conócenos.</h1><p>Nuestra inspiración: Acapulco</p></div></section>
 <section className="about-detail section-wrap"><div className="about-detail-image"><img src="/cafeteria-interior.jpg" alt="Kayroma Café"/></div><div><span className="eyebrow">NUESTRA INSPIRACIÓN: ACAPULCO</span><h2>Buscamos ser la cafetería más amada de la ciudad; el punto de encuentro, tu sitio favorito.</h2><p>Concebimos la relación empresa/cliente como una relación afectiva entre personas.</p><Link className="text-link" href="/ubicaciones">Encuentra nuestras sucursales <ArrowUpRight size={16}/></Link></div></section></>;
}
