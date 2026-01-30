import { test } from "../../fixtures/auth.fixture";
import {MyAdsPage} from "../../pages/myAdsPage/myAdsPage";
import {MainPage} from "../../pages/mainPage/mainPage";
import {NewAdPage} from "../../pages/newAdPage/newAdPage";
import {AdPage} from "../../pages/adPage/adPage";
import {DeletePopupPage} from "../../pages/deletePopupPage/deletePopupPage";
import {expect} from "@playwright/test";
import {LoginPopupPage} from "../../pages/loginPopupPage/loginPopupPage";

const E2E_USER_EMAIL = process.env.E2E_USER_EMAIL || "";
const E2E_USER_PASSWORD = process.env.E2E_USER_PASSWORD || "";

test("Открытие страницы Мои объявления", async ({ authedPage }) => {
    //arrange
    const mainPage = new MainPage(authedPage);
    const myAdsPage = new MyAdsPage(authedPage);

    //act
    await mainPage.openMainPage();
    await mainPage.openMyAdsPage();

    //assert
    await myAdsPage.waitForOpen();
    await expect(authedPage).toHaveURL("/my/advertisements");
    await expect(myAdsPage.myAdsTitle).toHaveText("Мои объявления");
});

test("Удаление объявления → проверка отсутствия на главной и в профиле", async ({ page }) => {
    //arrange
    const loginPopupPage = new LoginPopupPage(page);
    const mainPage = new MainPage(page);
    const newAdPage = new NewAdPage(page);
    const myAdsPage = new MyAdsPage(page);
    const adPage = new AdPage(page);
    const deletePopupPage = new DeletePopupPage(page);

    const email = E2E_USER_EMAIL;
    const password = E2E_USER_PASSWORD;

    //act
    await mainPage.openMainPage();
    await mainPage.openLoginDesktop();

    //assert
    await expect(mainPage.loginModal).toBeVisible();
    await loginPopupPage.waitForOpen();

    //act
    await loginPopupPage.fillLogin(email);
    await loginPopupPage.fillPassword(password);
    await loginPopupPage.clickLoginBtn();

    //assert
    await mainPage.assertUserIsLoggedIn();

    //act
    mainPage.openNewAdsPage();

    //assert
    await newAdPage.waitForOpen();
    await expect(newAdPage.titleInput).toBeVisible();

    //act
    const fullAd = {
        title: `Велосипед горный Stark #${Math.floor(Math.random() * 1000000)}`,
        description: "Алюминиевая рама 21\", 27 скоростей, новые покрышки. Подходит для ростовки 170-185 см.",
        price: "12000",
        photoPaths: "./photo/image.png",
        quantity: "1",
        enableQuantity: true
    };
    await newAdPage.fillAdForm(fullAd);
    await newAdPage.clickSubmitButton();

    //assert
    await myAdsPage.assertAdIsVisible(fullAd.title);

    //act
    await myAdsPage.clickAdByTitle(fullAd.title);

    //assert
    await adPage.waitForOpen();
    await expect(adPage.deleteButton).toBeVisible();

    //act
    await adPage.clickDeleteButton();

    //assert
    await expect(adPage.deleteModal).toBeVisible();
    await deletePopupPage.waitForOpen();

    //act
    await deletePopupPage.clickSubmitButton();

    //assert
    await myAdsPage.assertAdIsNotVisible(fullAd.title);

    //act
    await myAdsPage.openMainPage();

    //assert
    await mainPage.assertAdIsNotVisible(fullAd.title);
});
