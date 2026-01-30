import {expect, Locator, Page} from "@playwright/test";
import {BasePage} from "../basePage";

export class NotFoundPlug extends BasePage {
    protected pageName = "Заглушка «Ничего не найдено»";

    readonly notFoundImage: Locator;
    readonly notFoundTitle: Locator;
    readonly notFoundDescription: Locator;
    readonly createAdButton: Locator;

    constructor(page: Page) {
        super(page);
        this.notFoundImage = page.locator("img[alt=\"Ничего не найдено\"]");
        this.notFoundTitle = page.locator("h3:has-text(\"Ничего не найдено\")");
        this.notFoundDescription = page.locator("p:has-text(\"Задайте запрос по-другому\")");
        this.createAdButton = page.locator("button:has-text(\"Создать объявление\")");
    }

    protected root(): Locator {
        return this.notFoundImage;
    }

    async waitForOpen() {
        await this.notFoundImage.waitFor({ state: "visible" });
    }

    async notFoundPlugIsAvailable() {
        await expect(this.notFoundImage, "Изображение заглушки 'Ничего не найдено' должно отображаться").toBeVisible();

        await expect(this.notFoundTitle, "Заголовок 'Ничего не найдено' должен отображаться").toBeVisible();
        await expect(this.notFoundTitle, "Заголовок должен содержать текст 'Ничего не найдено'").toHaveText("Ничего не найдено");

        await expect(this.notFoundDescription, "Описание заглушки должно отображаться").toBeVisible();
        await expect(this.notFoundDescription, "Описание должно содержать полный текст").toContainText("Задайте запрос по-другому или установите более мягкие ограничения.");

        await expect(this.createAdButton, "Кнопка 'Создать объявление' должна отображаться").toBeVisible();
        await expect(this.createAdButton, "Кнопка должна содержать текст 'Создать объявление'").toHaveText("Создать объявление");
    }
}
