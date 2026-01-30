import {Locator, Page} from "@playwright/test";
import {BasePage} from "../basePage";

export class DeletePopupPage extends BasePage {
    protected pageName = "Попап с подтверждением удаления объявления";

    readonly submitButton: Locator;
    readonly diSubmitButton: Locator;


    constructor(page: Page) {
        super(page);
        this.submitButton = page.locator("[data-marker=\"delete-modal-confirm\"]");
        this.diSubmitButton = page.locator("[data-marker=\"delete-modal-cancel\"]");
    }

    protected root(): Locator {
        return this.submitButton;
    }

    async waitForOpen() {
        await this.submitButton.waitFor({ state: "visible" });
    }


    async clickSubmitButton() {
        await this.submitButton.click();
    }

    async clickDiSubmitButton() {
        await this.diSubmitButton.click();
    }

}
