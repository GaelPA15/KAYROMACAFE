import Link from "next/link";
import { ArrowUpRight, MapPin, ShoppingBag } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

export default function Home() {
  return <>
    <section className="home-hero">
      <div className="hero-overlay"/>
      <div className="hero-inner">
        <span className="eyebrow eyebrow-gold">KAYROMA CAFÉ</span>
        <h1>Bienvenido<br/><span>CAFÉS GUERRERENSES</span><br/>DE ESPECIALIDAD</h1>
        <p>Disfruta nuestros cafés del estado de Guerrero</p>
        <Link className="button button-gold" href="/ubicaciones">Encuentra nuestras sucursales <MapPin size={17}/></Link>
      </div>
      <div className="hero-bottom"><span>ACAPULCO · GUERRERO</span><span>CAFÉ CON ORIGEN</span></div>
    </section>

    <section className="about-preview section-wrap">
      <div className="about-photo"><img src="/cafeteria-interior.jpg" alt="Interior de Kayroma Café en Acapulco"/></div>
      <div className="about-copy">
        <span className="eyebrow">CONÓCENOS</span>
        <h2>Nuestra inspiración:<br/><em>Acapulco</em></h2>
        <p>Buscamos ser la cafetería más amada de la ciudad; el punto de encuentro, tu sitio favorito.</p>
        <p>Concebimos la relación empresa/cliente como una relación afectiva entre personas.</p>
        <Link className="text-link" href="/nosotros">Leer más <ArrowUpRight size={16}/></Link>
      </div>
    </section>

    <section className="coffee-section section-wrap">
      <div className="coffee-photo"><img src="/cafe-guerrerense.jpg" alt="Café guerrerense Kayroma"/></div>
      <div className="coffee-copy">
        <span className="eyebrow">NUESTROS CAFÉS</span>
        <h2>CAFÉS GUERRERENSES</h2>
        <p>Si estas en Acapulco no puedes perderte la oportunidad de probar nuestra selección de café de especialidad producido en el estado de Guerrero.</p>
        <p>Atoyac tiene la fama, de sus cafés naturales.</p>
        <p>Sus sabores afrutados y la acidez cítrica que los caracteriza, producirán en tu paladar; recuerdos a frutas fermentadas como la cereza del vino.</p>
        <p>En la región Montaña de Guerrero, hay unas comunidades no muy conocidas del municipio de Malinaltepec. De ellas proviene el café que en tolva, nos ofrece unos espressos jugosos, nuestro trabajo en la barra es resaltar el dulzor del caramelo y modular su acidez de dos mil metros de altura sobre el nivel del mar.</p>
        <a className="button button-dark" href="https://kayroma.mx/product-category/productos/cafe-en-grano/" target="_blank" rel="noreferrer">COMPRAR <ShoppingBag size={16}/></a>
      </div>
    </section>

    <section className="blog-preview section-wrap">
      <div className="blog-copy">
        <span className="eyebrow">VISITA NUESTRO BLOG</span>
        <h2>Un clavado al café</h2>
        <p>Esta es una invitación de Kayroma Café para introducirnos juntos al increíble mundo (mar) del café.</p>
        <Link className="button button-dark" href="/blog">Leer BLOG <ArrowUpRight size={16}/></Link>
      </div>
      <Link href="/blog" className="blog-art"><img src="/un-clavado-al-cafe.jpg" alt="Ilustración Un clavado al café"/></Link>
    </section>

    <section className="quote-section">
      <div className="quote-mark">“</div>
      <span className="eyebrow eyebrow-gold">EL MEJOR CAFÉ ES EL QUE TOMAMOS JUNTOS</span>
      <h2>KAYROMA CAFÉ</h2>
    </section>

    <section className="gallery-section section-wrap">
      <div className="gallery-heading"><span className="eyebrow">KAYROMA CAFÉ</span><h2>conoce kayroma café<br/><em>disfruta el café guerrerense</em></h2></div>
      <div className="gallery-grid">
        <img src="/metodo-v60.jpg" alt="Preparación de café en Kayroma"/>
        <img src="/barista-cafe.jpg" alt="Barista preparando café"/>
        <img src="/prensa-francesa.jpg" alt="Prensa francesa Kayroma"/>
      </div>
    </section>
  </>;
}
