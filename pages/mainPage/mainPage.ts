import { Locator, Page, expect } from "@playwright/test";
import {BasePage} from "../basePage";

export class MainPage extends BasePage {
    protected pageName = "Главная страница";

    readonly header: Locator;
    readonly mobileMenuButton: Locator;
    readonly loginButtonDesktop: Locator;
    readonly loginButtonMobile: Locator;
    readonly myAdsBtn: Locator;
    readonly userMenuBtn: Locator;
    readonly loginModal: Locator;
    readonly newAddBtn: Locator;
    readonly searchInput: Locator;
    readonly filterButton: Locator;
    readonly filterModal: Locator;
    readonly notFoundPlug: Locator;

    constructor(page: Page) {
        super(page);
        this.header = page.locator("header");
        this.mobileMenuButton = page.locator("[data-marker=\"mobile-menu-button\"]");
        this.loginButtonDesktop = page.locator("[data-marker=\"login-button-desktop\"]");
        this.loginButtonMobile = page.locator("[data-marker=\"login-button-mobile\"]");
        this.myAdsBtn = page.locator("[data-marker=\"my-ads-link\"]");
        this.userMenuBtn = page.locator("[data-marker=\"user-menu-button\"]");
        this.loginModal = page.locator("[data-marker=\"login-modal-content\"]");
        this.newAddBtn = page.locator("[data-marker=\"create-ad-button-desktop\"]");
        this.searchInput = page.locator("[data-marker=\"search-input\"]");
        this.filterButton = page.locator("[data-marker=\"sort-button\"]");
        this.filterModal = page.locator(".absolute.right-0.mt-2.w-48.bg-white.border.border-gray-200.rounded-lg.shadow-lg.z-10");
        this.notFoundPlug = page.locator("flex flex-col items-center justify-center py-12");
    }

    protected root(): Locator {
        return this.header;
    }

    async openMainPage() {
        await this.page.goto("/");
        await this.waitForOpen();
    }

    async openMyAdsPage() {
        await this.myAdsBtn.click();
    }

    async openNewAdsPage() {
        await this.newAddBtn.click();
    }

    async fillSearchInput(str: string) {
        await this.searchInput.fill(str);
    }

    async clickFilterButton() {
        await this.filterButton.click();
    }

    async openLoginDesktop() {
        await this.loginButtonDesktop.click();
    }

    async openLoginMobile() {
        await this.loginButtonMobile.click();
    }

    getAllPrices(): Locator {
        return this.page.locator("[data-marker=\"ad-card-price\"]");
    }

    getAllTitles(): Locator {
        return this.page.locator("[data-marker=\"ad-card-title\"]");
    }

    getAdByTitle(title: string): Locator {
        return this.page.locator(`[data-marker="advertisement-card"]:has-text("${title}")`);
    }

    async getAllTitlesString(): Promise<string[]> {
        const titlesElements = await this.getAllTitles().all();
        const titles: string[] = [];

        for (const title of titlesElements) {
            const text = await title .textContent();
            titles.push(text);
        }
        return titles;
    }

    async getAllPricesNumbers(): Promise<number[]> {
        const priceElements = await this.getAllPrices().all();
        const prices: number[] = [];

        for (const element of priceElements) {
            const text = await element.textContent();
            if (text) {
                const lowerText = text.toLowerCase().trim();

                if (lowerText.includes("Бесплатно")) {
                    prices.push(0);
                    continue;
                }

                const priceMatch = text.match(/[\d\s]+([,.]\d+)?/);

                if (priceMatch && priceMatch[0]) {
                    const priceStr = priceMatch[0].replace(/\s+/g, "").replace(",", ".");
                    const priceNumber = parseFloat(priceStr);

                    if (!isNaN(priceNumber)) {
                        prices.push(priceNumber);
                    } else {
                        prices.push(0);
                    }
                } else {
                    prices.push(0);
                }
            } else {
                prices.push(0);
            }
        }

        return prices;
    }

    async assertUserIsLoggedIn() {
        await expect(
            this.userMenuBtn,
            "Пользователь не авторизован")
            .toBeVisible();
    }

    async assertAdIsNotVisible(title: string) {
        const ad = this.getAdByTitle(title);
        await expect(
            ad,
            `Объявление с заголовком "${title}" не найдено на странице`
        ).not.toBeVisible();
    }
}
