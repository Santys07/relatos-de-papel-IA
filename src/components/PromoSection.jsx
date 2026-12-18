// src/components/PromoSection.jsx
// Sección "Oferta de temporada": banner promocional.
import { ArrowRight, Tag } from "lucide-react";

export default function PromoSection({ onAction }) {
  return (
    <section className="landing-promo" aria-labelledby="landing-promo-title">
      <span className="pill pill-gold">
        <Tag size={18} aria-hidden="true" /> Oferta de temporada
      </span>
      <h2 id="landing-promo-title" className="landing-promo__title">
        20 % de descuento en tu primera compra
      </h2>
      <p className="landing-promo__text">
        Regístrate y estrena tu biblioteca con un precio especial. Promoción válida por tiempo limitado.
      </p>
      <button type="button" className="btn btn-light btn-lg" onClick={onAction}>
        Aprovechar oferta <ArrowRight size={18} aria-hidden="true" />
      </button>
    </section>
  );
}
