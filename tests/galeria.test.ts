import { describe, expect, it } from "vitest";
import { cardPose, fillRing, ringOffset } from "@/lib/galeria";

describe("leque da galeria", () => {
  it("repete as fotos em voltas completas até ter pelo menos 6 cartões", () => {
    expect(fillRing(["a", "b", "c"])).toEqual(["a", "b", "c", "a", "b", "c"]);
    expect(fillRing([1, 2, 3, 4])).toHaveLength(8);
    expect(fillRing([])).toEqual([]);
  });

  it("usa o caminho mais curto, para frente e para trás, depois de várias voltas", () => {
    expect(ringOffset(0, 0, 6)).toBe(0);
    expect(ringOffset(5, 0, 6)).toBe(-1);
    expect(ringOffset(0, 13, 6)).toBe(-1);
    expect(ringOffset(5, -1, 6)).toBe(0);
  });

  it("deixa a foto da frente reta e esconde as que dão a volta por trás", () => {
    expect(cardPose(0)).toMatchObject({ opacity: 1, shade: 0, layer: 100 });
    expect(Math.abs(cardPose(0).rotate)).toBe(0);
    expect(cardPose(1).rotate).toBe(-cardPose(-1).rotate);
    expect(cardPose(3).opacity).toBe(0);
  });
});
