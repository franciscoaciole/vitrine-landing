// src/components/FinalCTA.tsx
import AnimatedTitle from "@/components/AnimatedTitle";
import { product } from "@/config/product";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function FinalCTA() {
  const { cta, price } = product;

  return (
    <section id="contato" className="px-4 md:px-8 py-16 md:py-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-[radial-gradient(80%_120%_at_50%_0%,rgb(var(--accent-rgb)/0.12),transparent_60%)] px-6 py-20 md:py-28 text-center">
        <AnimatedTitle className="t-h2 max-w-3xl mx-auto" parts={[{ text: cta.title }]} />
        <p className="t-lead mt-5 max-w-xl mx-auto">{cta.text}</p>

        {price.value && (
          <div className="mt-12">
            <p className="t-num text-6xl md:text-7xl">{price.value}</p>
            {price.installments && <p className="mt-3 text-muted">{price.installments}</p>}
            {price.note && <p className="mt-1 text-sm text-muted">{price.note}</p>}
          </div>
        )}

        <div className="mt-10 flex flex-col items-center gap-6">
          <WhatsAppButton origem="contato" />
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted">
          <li>Resposta pelo WhatsApp</li>
          <li>Sem cadastro</li>
          <li>Pagamento combinado direto</li>
        </ul>
      </div>
    </section>
  );
}
