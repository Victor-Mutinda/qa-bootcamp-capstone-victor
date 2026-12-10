
import { test, expect } from "@playwright/test";

test("TS-004: Filter products by a price range", async ({ request }) => {
    const minimumPrice = 5;
    const maximumPrice = 15;

    

    const response = await request.get("https://api.practicesoftwaretesting.com/products", {
        params: {
            between: `price,${minimumPrice},${maximumPrice}`,
        },
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    // Confirm that the API returned a product collection.
    expect(responseBody.data).toBeDefined();
    expect(Array.isArray(responseBody.data)).toBe(true);
    expect(responseBody.data.length).toBeGreaterThan(0);

    // Verify that every returned product is within the inclusive price range.
    for (const product of responseBody.data) {
        expect(Number(product.price)).toBeGreaterThanOrEqual(minimumPrice);
        expect(Number(product.price)).toBeLessThanOrEqual(maximumPrice);
    }
});
