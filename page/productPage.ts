import { expect, type Locator, type Page } from "@playwright/test";

export class SearchPage {
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly productCards: Locator;
    readonly productNames: Locator;
    readonly productPrices: Locator;
    readonly minimumPriceSlider: Locator;
    readonly maximumPriceSlider: Locator;

    constructor(readonly page: Page) {
        this.searchInput = page.getByRole("textbox", { name: "Search", exact: true });
        this.searchButton = page.getByRole("button", { name: "Search", exact: true });
        this.productCards = page.locator('a[data-test^="product-"]');
        this.productNames = this.productCards.getByRole("heading", { level: 5 });
        this.productPrices = this.productCards.locator('[data-test="product-price"]');
        this.minimumPriceSlider = page.getByRole("slider", {
            name: "ngx-slider",
            exact: true,
        });
        this.maximumPriceSlider = page.getByRole("slider", {
            name: "ngx-slider-max",
            exact: true,
        });
    }

    async goto() {
        await this.page.goto("https://practicesoftwaretesting.com");
    }

    async searchProduct(productName: string) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    async filterByCategory(categoryName: string) {
        await this.page
            .getByRole("checkbox", { name: categoryName, exact: true })
            .check();
    }

    async setPriceRange(minimumPrice: number, maximumPrice: number) {
        const sliderFloor = await this.getSliderValue(
            this.minimumPriceSlider,
            "aria-valuemin"
        );
        const sliderCeiling = await this.getSliderValue(
            this.maximumPriceSlider,
            "aria-valuemax"
        );

        if (
            minimumPrice < sliderFloor ||
            maximumPrice > sliderCeiling ||
            minimumPrice > maximumPrice
        ) {
            throw new Error(
                `Price range must be between ${sliderFloor} and ${sliderCeiling}.`
            );
        }

        await this.minimumPriceSlider.focus();
        await this.minimumPriceSlider.press("Home");
        await expect(this.minimumPriceSlider).toHaveAttribute(
            "aria-valuenow",
            String(sliderFloor)
        );
        await this.increaseSliderTo(
            this.minimumPriceSlider,
            sliderFloor,
            minimumPrice
        );

        await this.maximumPriceSlider.focus();
        await this.maximumPriceSlider.press("Home");
        await expect(this.maximumPriceSlider).toHaveAttribute(
            "aria-valuenow",
            String(minimumPrice)
        );
        await this.increaseSliderTo(
            this.maximumPriceSlider,
            minimumPrice,
            maximumPrice
        );
    }

    async resultCount(): Promise<number> {
        return this.productCards.count();
    }

    async allResultNamesContain(searchTerm: string): Promise<boolean> {
        const names = await this.productNames.allTextContents();

        return (
            names.length > 0 &&
            names.every((name) =>
                name.toLowerCase().includes(searchTerm.toLowerCase())
            )
        );
    }

    async allResultPricesInRange(
        minimumPrice: number,
        maximumPrice: number
    ): Promise<boolean> {
        const prices = await this.productPrices.allTextContents();
        const numericPrices = prices.map((price) =>
            Number(price.replace(/[^\d.]/g, ""))
        );

        return (
            numericPrices.length > 0 &&
            numericPrices.every(
                (price) => price >= minimumPrice && price <= maximumPrice
            )
        );
    }

    async expectAllResultProductsToBelongTo(categoryName: string) {
        const productPaths = await this.productCards.evaluateAll((cards) =>
            cards
                .map((card) => card.getAttribute("href"))
                .filter((href): href is string => href !== null)
        );

        expect(productPaths).not.toHaveLength(0);

        const detailPage = await this.page.context().newPage();

        try {
            for (const productPath of productPaths) {
                await detailPage.goto(new URL(productPath, this.page.url()).toString());
                await expect(
                    detailPage.getByLabel("category", { exact: true })
                ).toHaveText(categoryName);
            }
        } finally {
            await detailPage.close();
        }
    }

    private async getSliderValue(slider: Locator, attribute: string): Promise<number> {
        const value = await slider.getAttribute(attribute);

        if (value === null || Number.isNaN(Number(value))) {
            throw new Error(`Unable to read ${attribute} from the price slider.`);
        }

        return Number(value);
    }

    private async increaseSliderTo(
        slider: Locator,
        currentValue: number,
        targetValue: number
    ) {
        for (let value = currentValue + 1; value <= targetValue; value++) {
            await slider.press("ArrowRight");
            await expect(slider).toHaveAttribute("aria-valuenow", String(value));
        }
    }
}
