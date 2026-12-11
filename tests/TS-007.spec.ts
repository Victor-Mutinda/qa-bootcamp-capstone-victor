import { expect, test } from "@playwright/test";
import { SearchPage } from "../page/productPage";

test("TS-007: Combine product search, category and price filters", async ({ page, request }) => {
    const productsPage = new SearchPage(page, request);
    const searchTerm = "Hammer";
    const categoryName = "Hammer";
    const minimumPrice = 5;
    const maximumPrice = 15;

    await productsPage.goto();
    await productsPage.searchProduct(searchTerm);
    await productsPage.filterByCategory(categoryName);
    await productsPage.setPriceRange(minimumPrice, maximumPrice);

    await expect.poll(() => productsPage.resultCount()).toBeGreaterThan(0);
    await expect
        .poll(() => productsPage.allResultNamesContain(searchTerm))
        .toBe(true);
    await expect
        .poll(() => productsPage.allResultPricesInRange(minimumPrice, maximumPrice))
        .toBe(true);

    await productsPage.expectAllResultProductsToBelongTo(categoryName);
});
