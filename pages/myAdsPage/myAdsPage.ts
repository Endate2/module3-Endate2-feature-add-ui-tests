import { Locator, Page, expect } from "@playwright/test";
import {BasePage} from "../basePage";

export class MyAdsPage extends BasePage {
    protected pageName = "Мои объявления";

    readonly emptyStateTitle: Locator;
    readonly myAdsTitle: Locator;
    readonly mainLink: Locator;

    constructor(page: Page) {
        super(page);
        this.myAdsTitle = page.locator("[data-marker=\"my-ads-title\"]");
        this.emptyStateTitle = page.locator("[data-marker=\"empty-state-title\"]");
        this.mainLink = page.locator("header [data-marker=\"logo-link\"]").first();
    }

    protected root(): Locator {
        return this.myAdsTitle;
    }


    getAdByTitle(title: string): Locator {
        return this.page.locator(`[data-marker="my-ad-card"]:has-text("${title}")`);
    }


    async openMainPage() {
        await this.mainLink.click();
    }

    async assertAdIsVisible(title: string) {
        const ad = this.getAdByTitle(title);
        await expect(
            ad,
            `Объявление с заголовком "${title}" не найдено на странице`
        ).toBeVisible();
    }
    async assertAdIsNotVisible(title: string) {
        const ad = this.getAdByTitle(title);
        await expect(
            ad,
            `Объявление с заголовком "${title}" не найдено на странице`
        ).not.toBeVisible();
    }

    async clickAdByTitle(exactTitle) {
        const adLink = this.page.locator(`xpath=//*[@data-marker="my-ad-card-title"][contains(text(), "${exactTitle}")]/ancestor::a`);

        await adLink.click();
    }
}
