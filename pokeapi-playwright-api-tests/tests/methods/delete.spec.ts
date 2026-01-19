import { test, expect } from "@playwright/test";
import { BASE_URL, ENDPOINTS } from "../../utils/constants";

test.describe("DELETE Method Tests", () => {
  test("DELETE /pokemon/pikachu returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.delete(`${BASE_URL}${ENDPOINTS.POKEMON}/pikachu`);
    expect(res.status()).toBe(404);
  });

  test("DELETE /pokemon/25 returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.delete(`${BASE_URL}${ENDPOINTS.POKEMON}/25`);
    expect(res.status()).toBe(404);
  });

  test("DELETE /pokemon/1 returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.delete(`${BASE_URL}${ENDPOINTS.POKEMON}/1`);
    expect(res.status()).toBe(404);
  });

  test("DELETE /move/thunder-punch returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.delete(`${BASE_URL}${ENDPOINTS.MOVE}/thunder-punch`);
    expect(res.status()).toBe(404);
  });

  test("DELETE /ability/static returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.delete(`${BASE_URL}${ENDPOINTS.ABILITY}/static`);
    expect(res.status()).toBe(404);
  });

  test("DELETE /type/electric returns 404 (Method Not Supported)", async ({ request }) => {
    const res = await request.delete(`${BASE_URL}${ENDPOINTS.TYPE}/electric`);
    expect(res.status()).toBe(404);
  });

  test("DELETE /pokemon (collection) returns 404", async ({ request }) => {
    const res = await request.delete(`${BASE_URL}${ENDPOINTS.POKEMON}`);
    expect(res.status()).toBe(404);
  });

  test("DELETE non-existent resource returns 404", async ({ request }) => {
    const res = await request.delete(`${BASE_URL}${ENDPOINTS.POKEMON}/99999`);
    expect(res.status()).toBe(404);
  });
});
