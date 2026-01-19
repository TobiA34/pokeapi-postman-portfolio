import { expect } from "@playwright/test";

export function expectPokemonShape(p: any) {
  expect(p).toHaveProperty("id");
  expect(typeof p.id).toBe("number");

  expect(p).toHaveProperty("name");
  expect(typeof p.name).toBe("string");

  expect(p).toHaveProperty("types");
  expect(Array.isArray(p.types)).toBeTruthy();

  expect(p).toHaveProperty("abilities");
  expect(Array.isArray(p.abilities)).toBeTruthy();
}

export function expectAbilityShape(a: any) {
  expect(a).toHaveProperty("name");
  expect(typeof a.name).toBe("string");

  expect(a).toHaveProperty("effect_entries");
  expect(Array.isArray(a.effect_entries)).toBeTruthy();
}

export function expectMoveShape(m: any) {
  expect(m).toHaveProperty("name");
  expect(typeof m.name).toBe("string");

  // power/accuracy can be null
  expect(m).toHaveProperty("power");
  expect(m.power === null || typeof m.power === "number").toBeTruthy();
}
