import {Locator, Page} from "@playwright/test";
import {BasePage} from "../basePage";

export class NewAdPage extends BasePage {
    protected pageName = "Cоздание нового объявления";

    readonly titleInput: Locator;
    readonly descriptionInput: Locator;
    readonly priceInput: Locator;
    readonly photoInput: Locator;
    readonly addPhotoButton: Locator;
    readonly toggleButton: Locator;
    readonly quantityInput: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        super(page);
        this.titleInput = page.locator("[data-marker=\"title-input\"]");
        this.descriptionInput = page.locator("[data-marker=\"description-input\"]");
        this.priceInput = page.locator("[data-marker=\"price-input\"]");
        this.photoInput = page.locator("[data-marker=\"photo-input\"]");
        this.addPhotoButton = page.locator("[data-marker=\"add-photo-button\"]");
        this.toggleButton = page.locator("[data-marker=\"quantity-toggle\"]");
        this.quantityInput = page.locator("[data-marker=\"quantity-input\"]");
        this.submitButton = page.locator("[data-marker=\"submit-button\"]");
    }

    protected root(): Locator {
        return this.titleInput;
    }

    async waitForOpen() {
        await this.titleInput.waitFor({state: "visible"});
    }

    async fillTitle(str: string) {
        await this.titleInput.fill(str);
    }

    async fillDescription(str: string) {
        await this.descriptionInput.fill(str);
    }

    async fillPrice(str: string) {
        await this.priceInput.fill(str);
    }

    async fillQuantity(str: string) {
        await this.quantityInput.fill(str);
    }

    async uploadPhoto(filePath: string) {
        await this.photoInput.setInputFiles(filePath);
    }

    async uploadMultiplePhotos(filePaths: string[]) {
        await this.photoInput.setInputFiles(filePaths);
    }

    async clickAddPhotoButton() {
        await this.addPhotoButton.click();
    }

    async clickToggleButton() {
        await this.toggleButton.click();
    }

    async clickSubmitButton() {
        await this.submitButton.click();
    }

    async fillAdForm(data: {
        title: string;
        description: string;
        price: string;
        photoPaths?: string | string[];
        quantity?: string;
        enableQuantity?: boolean;
    }) {
        await this.fillTitle(data.title);
        await this.fillDescription(data.description);
        await this.fillPrice(data.price);

        if (data.photoPaths) {
            if (Array.isArray(data.photoPaths)) {
                await this.uploadMultiplePhotos(data.photoPaths);
            } else {
                await this.uploadPhoto(data.photoPaths);
            }
        }

        if (data.enableQuantity) {
            await this.clickToggleButton();
            if (data.quantity) {
                await this.fillQuantity(data.quantity);
            }
        }
    }
}
