import { test, expect } from "@playwright/test";
import { expectPokemonShape, expectAbilityShape, expectMoveShape } from "../../utils/validators";
import { BASE_URL, ENDPOINTS } from "../../utils/constants";

test.describe("GET Method Tests", () => {
  test.describe("Pokemon endpoints", () => {
    test("GET /pokemon/pikachu returns 200 + valid pokemon shape", async ({ request }) => {
      const res = await request.get(`${BASE_URL}${ENDPOINTS.POKEMON}/pikachu`);
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.name).toBe("pikachu");
      expectPokemonShape(body);
    });

    test("GET /pokemon/25 returns 200 and matches id", async ({ request }) => {
      const res = await request.get(`${BASE_URL}${ENDPOINTS.POKEMON}/25`);
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.id).toBe(25);
      expectPokemonShape(body);
    });

    test("GET /pokemon with pagination", async ({ request }) => {
      const res = await request.get(`${BASE_URL}${ENDPOINTS.POKEMON}?limit=10&offset=0`);
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body).toHaveProperty("count");
      expect(body).toHaveProperty("results");
      expect(Array.isArray(body.results)).toBeTruthy();
      expect(body.results.length).toBeGreaterThan(0);
    });

    test("Negative: GET /pokemon/not-real returns 404", async ({ request }) => {
      const res = await request.get(`${BASE_URL}${ENDPOINTS.POKEMON}/not-a-real-pokemon-123`);
      expect(res.status()).toBe(404);
    });

    test("Negative: GET /pokemonn/pikachu returns 400", async ({ request }) => {
      const res = await request.get(`${BASE_URL}/pokemonn/pikachu`);
      expect(res.status()).toBe(400);
    });
  });

  test.describe("Move endpoints", () => {
    test("GET /move/thunder-punch returns 200 + valid move shape", async ({ request }) => {
      const res = await request.get(`${BASE_URL}${ENDPOINTS.MOVE}/thunder-punch`);
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.name).toBe("thunder-punch");
      expectMoveShape(body);
    });

    test("GET /move with ID", async ({ request }) => {
      const res = await request.get(`${BASE_URL}${ENDPOINTS.MOVE}/1`);
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body).toHaveProperty("id");
      expect(body).toHaveProperty("name");
      expectMoveShape(body);
    });
  });

  test.describe("Ability endpoints", () => {
    test("GET ability from pokemon response (chained)", async ({ request }) => {
      const pokemonRes = await request.get(`${BASE_URL}${ENDPOINTS.POKEMON}/pikachu`);
      expect(pokemonRes.status()).toBe(200);

      const pokemon = await pokemonRes.json();
      const abilityUrl: string = pokemon.abilities[0].ability.url;

      // abilityUrl is absolute; Playwright can call it directly
      const abilityRes = await request.get(abilityUrl);
      expect(abilityRes.status()).toBe(200);

      const ability = await abilityRes.json();
      expectAbilityShape(ability);
    });

    test("GET /ability/static returns 200", async ({ request }) => {
      const res = await request.get(`${BASE_URL}${ENDPOINTS.ABILITY}/static`);
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.name).toBe("static");
      expectAbilityShape(body);
    });
  });

  test.describe("Type endpoints", () => {
    test("GET /type/electric returns 200", async ({ request }) => {
      const res = await request.get(`${BASE_URL}${ENDPOINTS.TYPE}/electric`);
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.name).toBe("electric");
      expect(body).toHaveProperty("pokemon");
      expect(Array.isArray(body.pokemon)).toBeTruthy();
    });
  });
});
