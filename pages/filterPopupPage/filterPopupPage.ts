import {Locator, Page} from "@playwright/test";
import {BasePage} from "../basePage";

export class FilterPopupPage extends BasePage {
    protected pageName = "Попап с авторизацией";

    readonly newestButton: Locator;
    readonly oldestButton: Locator;
    readonly cheapestButton: Locator;
    readonly expensiveButton: Locator;

    constructor(page: Page) {
        super(page);
        this.newestButton = page.locator("[data-marker=\"sort-option-newest\"]");
        this.oldestButton = page.locator("[data-marker=\"sort-option-oldest\"]");
        this.cheapestButton = page.locator("[data-marker=\"sort-option-cheapest\"]");
        this.expensiveButton = page.locator("[data-marker=\"sort-option-expensive\"]");
    }

    protected root(): Locator {
        return this.newestButton;
    }

    async waitForOpen() {
        await this.newestButton.waitFor({ state: "visible" });
    }

    async clickNewestButton() {
        await this.newestButton.click();
    }

    async clickOldestButton() {
        await this.oldestButton.click();
    }

    async clickCheapestButton() {
        await this.cheapestButton.click();
    }

    async clickExpensiveButton() {
        await this.expensiveButton.click();
    }

}
