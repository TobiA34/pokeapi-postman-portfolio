import { test, expect } from "@playwright/test";
import { BASE_URL, ENDPOINTS } from "../../utils/constants";

test.describe("POST Method Tests", () => {
  test("POST /pokemon/pikachu returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.post(`${BASE_URL}${ENDPOINTS.POKEMON}/pikachu`, {
      data: {
        name: "test-pokemon",
      },
    });
    expect(res.status()).toBe(404);
  });

  test("POST /pokemon returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.post(`${BASE_URL}${ENDPOINTS.POKEMON}`, {
      data: {
        name: "new-pokemon",
        type: "electric",
      },
    });
    expect(res.status()).toBe(404);
  });

  test("POST /move/thunder-punch returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.post(`${BASE_URL}${ENDPOINTS.MOVE}/thunder-punch`, {
      data: {
        power: 75,
      },
    });
    expect(res.status()).toBe(404);
  });

  test("POST with JSON body to /ability returns 404", async ({ request }) => {
    const res = await request.post(`${BASE_URL}${ENDPOINTS.ABILITY}`, {
      data: {
        name: "new-ability",
        effect: "Test effect",
      },
      headers: {
        "Content-Type": "application/json",
      },
    });
    expect(res.status()).toBe(404);
  });
});
