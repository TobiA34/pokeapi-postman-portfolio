import { test, expect } from "@playwright/test";
import { BASE_URL, ENDPOINTS } from "../../utils/constants";

test.describe("PUT Method Tests", () => {
  test("PUT /pokemon/pikachu returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.put(`${BASE_URL}${ENDPOINTS.POKEMON}/pikachu`, {
      data: {
        name: "pikachu-updated",
        weight: 10,
      },
      headers: {
        "Content-Type": "application/json",
      },
    });
    expect(res.status()).toBe(404);
  });

  test("PUT /pokemon/25 returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.put(`${BASE_URL}${ENDPOINTS.POKEMON}/25`, {
      data: {
        id: 25,
        name: "pikachu",
        base_experience: 112,
        height: 4,
        weight: 60,
      },
    });
    expect(res.status()).toBe(404);
  });

  test("PUT /move/thunder-punch returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.put(`${BASE_URL}${ENDPOINTS.MOVE}/thunder-punch`, {
      data: {
        name: "thunder-punch",
        power: 100,
        accuracy: 100,
      },
    });
    expect(res.status()).toBe(404);
  });

  test("PUT /ability/static returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.put(`${BASE_URL}${ENDPOINTS.ABILITY}/static`, {
      data: {
        name: "static",
        effect_entries: [
          {
            effect: "Updated effect",
            language: { name: "en" },
          },
        ],
      },
    });
    expect(res.status()).toBe(404);
  });

  test("PUT with empty body returns 404", async ({ request }) => {
    const res = await request.put(`${BASE_URL}${ENDPOINTS.POKEMON}/1`, {
      data: {},
    });
    expect(res.status()).toBe(404);
  });
});
