// src/components/AdvantagesSection.jsx
// Sección "¿Por qué comprar con nosotros?": ventajas de la tienda.
import { Library, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const ADVANTAGES = [
  { icon: Truck, title: "Envío rápido", text: "Recibe tus libros en pocos días, bien protegidos." },
  { icon: ShieldCheck, title: "Pago seguro", text: "Tus datos están protegidos en cada compra." },
  { icon: Library, title: "Catálogo amplio", text: "Clásicos, novedades y joyas por descubrir." },
  { icon: RotateCcw, title: "Devoluciones fáciles", text: "Si no te convence, lo devuelves sin complicaciones." },
];

export default function AdvantagesSection() {
  return (
    <section className="section" aria-labelledby="landing-advantages-title">
      <h2 id="landing-advantages-title" className="section-title">
        ¿Por qué comprar con nosotros?
      </h2>
      <div className="tile-grid">
        {ADVANTAGES.map(({ icon: Icon, title, text }) => (
          <article key={title} className="tile tile-pad tile-center">
            <span className="icon-circle">
              <Icon size={26} aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
