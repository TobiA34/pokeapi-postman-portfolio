import { test, expect } from "@playwright/test";
import { BASE_URL, ENDPOINTS } from "../../utils/constants";

test.describe("PATCH Method Tests", () => {
  test("PATCH /pokemon/pikachu returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.patch(`${BASE_URL}${ENDPOINTS.POKEMON}/pikachu`, {
      data: {
        weight: 10,
      },
      headers: {
        "Content-Type": "application/json",
      },
    });
    expect(res.status()).toBe(404);
  });

  test("PATCH /pokemon/25 returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.patch(`${BASE_URL}${ENDPOINTS.POKEMON}/25`, {
      data: {
        base_experience: 150,
      },
    });
    expect(res.status()).toBe(404);
  });

  test("PATCH /move/thunder-punch returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.patch(`${BASE_URL}${ENDPOINTS.MOVE}/thunder-punch`, {
      data: {
        power: 80,
      },
    });
    expect(res.status()).toBe(404);
  });

  test("PATCH /ability/static returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.patch(`${BASE_URL}${ENDPOINTS.ABILITY}/static`, {
      data: {
        effect_entries: [
          {
            effect: "Partial update",
            language: { name: "en" },
          },
        ],
      },
    });
    expect(res.status()).toBe(404);
  });

  test("PATCH with minimal data returns 404", async ({ request }) => {
    const res = await request.patch(`${BASE_URL}${ENDPOINTS.POKEMON}/1`, {
      data: {
        name: "updated-name",
      },
    });
    expect(res.status()).toBe(404);
  });
});
