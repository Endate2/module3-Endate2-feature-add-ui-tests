import { test } from "../../fixtures/auth.fixture";
import {FilterPopupPage} from "../../pages/filterPopupPage/filterPopupPage";
import {MainPage} from "../../pages/mainPage/mainPage";
import {NotFoundPlug} from "../../pages/notFoundPlug/notFoundPlug";
import {expect} from "@playwright/test";
import {validatePricesAreAscending, validateTitlesContainKeyword} from "../../helpers/searchHelpers";
import {deleteAdvertisement} from "../../helpers/deleteAdvertisementHelper";

test("Поиск + фильтры → отображение корректного результата", async ({authedPageWithAds}) => {

    const { page, adDataIds, auth ,api} = authedPageWithAds;

    //arrange
    const mainPage = new MainPage(page);
    const filterPopupPage = new FilterPopupPage(page);

    //act
    await mainPage.openMainPage();
    await mainPage.fillSearchInput("ноутбук");
    await mainPage.clickFilterButton();

    //assert
    await expect(mainPage.filterModal).toBeVisible();
    await filterPopupPage.waitForOpen();

    //act
    await filterPopupPage.clickCheapestButton();

    //assert
    const prices = await mainPage.getAllPricesNumbers();
    await validatePricesAreAscending(prices);
    const titles = await mainPage.getAllTitlesString();
    await validateTitlesContainKeyword(titles);

    for (const id of adDataIds) {
        await deleteAdvertisement(api,auth,id);
    }
});

test("Поиск несуществующего товара → заглушка «Ничего не найдено»", async ({authedPage}) => {
    //arrange
    const mainPage = new MainPage(authedPage);
    const notFoundPlug = new NotFoundPlug(authedPage);

    //act
    await mainPage.openMainPage();
    await mainPage.fillSearchInput("zzzzzz");
    await notFoundPlug.waitForOpen();

    //assert
    await notFoundPlug.notFoundPlugIsAvailable();
});
