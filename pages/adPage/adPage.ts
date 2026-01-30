import {Locator, Page} from "@playwright/test";
import {BasePage} from "../basePage";

export class AdPage extends BasePage {
    protected pageName = "Странице объявления";

    readonly deleteButton: Locator;
    readonly editButton: Locator;
    readonly deleteModal: Locator;


    constructor(page: Page) {
        super(page);
        this.deleteButton = page.locator("[data-marker=\"ad-actions-delete-button\"]");
        this.editButton = page.locator("[data-marker=\"ad-actions-edit-button\"]");
        this.deleteModal = page.locator("[data-marker=\"delete-modal-content\"]");
    }

    protected root(): Locator {
        return this.deleteButton;
    }

    async waitForOpen() {
        await this.deleteButton.waitFor({ state: "visible" });
    }



    async clickDeleteButton() {
        await this.deleteButton.click();
    }

    async clickEditButton () {
        await this.editButton.click();
    }

}
