import { expect, test } from "@playwright/test";

type ProductSearchResponse = {
    data: unknown[];
};

function isProductSearchResponse(body: unknown): body is ProductSearchResponse {
    return (
        typeof body === "object" &&
        body !== null &&
        "data" in body &&
        Array.isArray(body.data)
    );
}

test("TS-001 API: Search using an exact product name", async ({ request }) => {
    const searchTerm = "Combination Pliers";
    const apiBaseUrl =
        process.env.TOOLSHOP_API_URL ??
        "https://api.practicesoftwaretesting.com";
    const searchUrl = new URL("/products/search", apiBaseUrl);
    searchUrl.searchParams.set("q", searchTerm);

    const response = await request.get(searchUrl.toString());

    expect(
        response.status(),
        "Expected the product search API to return HTTP 200."
    ).toBe(200);

    const responseBody: unknown = await response.json();
    if (!isProductSearchResponse(responseBody)) {
        throw new Error(
            "Expected the product search API response to contain a data array."
        );
    }

    const hasExactProductMatch = responseBody.data.some(
        (product) =>
            typeof product === "object" &&
            product !== null &&
            "name" in product &&
            product.name === searchTerm
    );

    expect(
        hasExactProductMatch,
        `Expected the search response to contain a product named exactly "${searchTerm}".`
    ).toBe(true);
});
