// src/lib/galeria.ts
//
// Contas do leque 3D da galeria, separadas do componente para poderem ser testadas.

/** Mínimo de cartões no anel: com menos, a volta de uma ponta à outra apareceria. */
const MIN_CARDS = 6;

/** Repete as fotos até o anel ter cartões suficientes para girar sem emenda. */
export function fillRing<T>(photos: T[]): T[] {
  if (photos.length === 0) return [];
  const rounds = Math.ceil(MIN_CARDS / photos.length);
  return Array.from({ length: rounds }, () => photos).flat();
}

/** Distância do cartão até o da frente, pelo caminho mais curto do anel (negativa = à esquerda). */
export function ringOffset(position: number, active: number, total: number): number {
  const forward = (((position - active) % total) + total) % total;
  return forward > total / 2 ? forward - total : forward;
}

/** Posição de um cartão no leque. Aceita distância quebrada, usada enquanto a pessoa arrasta. */
export function cardPose(offset: number) {
  const side = Math.sign(offset);
  const distance = Math.abs(offset);
  const near = Math.min(distance, 1);
  const far = Math.min(Math.max(distance - 1, 0), 2);
  return {
    x: side * (near * 66 + far * 34),
    z: -(near * 260 + far * 160),
    rotate: -side * near * 48,
    shade: Math.min(0.75, near * 0.4 + far * 0.25),
    opacity: distance <= 2 ? 1 : Math.max(0, 1 - (distance - 2) * 2),
    layer: 100 - Math.round(distance * 10),
  };
}
