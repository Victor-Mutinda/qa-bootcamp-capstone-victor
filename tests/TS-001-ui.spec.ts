import { expect, test } from "@playwright/test";
import { SearchPage } from "../page/productPage";

test("TS-001 UI: Search using an exact product name", async ({ page, request }) => {
    const searchPage = new SearchPage(page, request);
    const productName = "Combination Pliers";

    await searchPage.goto();
    await searchPage.searchProduct(productName);

    await expect(searchPage.productCards.first()).toBeVisible();
    await expect(searchPage.productNames.first()).toHaveText(productName);
});
