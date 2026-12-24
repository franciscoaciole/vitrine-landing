// src/components/Highlights.tsx
import { product } from "@/config/product";

export default function Highlights() {
  const { title, subtitle, items } = product.highlights;

  return (
    <section className="bg-neutral-950 text-white px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          {title}
        </h2>
        <p className="text-center text-neutral-400 mb-12">{subtitle}</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item) => (
            <div
              key={item.label}
              className="bg-neutral-900 rounded-2xl px-5 py-6 border border-neutral-800 text-center"
            >
              <p className="text-green-500 font-bold text-3xl md:text-4xl tracking-tight">
                {item.value}
              </p>
              <p className="mt-2 font-semibold">{item.label}</p>
              <p className="mt-1 text-sm text-neutral-500 leading-snug">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
