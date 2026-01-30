import {
    test as base,
    expect,
    Page,
    request as pwRequest,
    APIRequestContext,
} from "@playwright/test";
import { login } from "../helpers/authHelper";
import { applyAuthToLocalStorage } from "../helpers/authSetStorageHelper";
import {createAdvertisement} from "../helpers/createAdvertisementHelper";
import {AdData, AuthResponse} from "../helpers/types";

type Fixtures = {
    api: APIRequestContext;
    auth: AuthResponse;
    authedPage: Page;
    authedPageWithAds: {
        page: Page;
        adDataIds: string[];
        auth: AuthResponse;
        api: APIRequestContext;
    };
};

const API_BASE = "https://testboard.avito.com";


export const test = base.extend<Fixtures>({
    api: async ({ request: _request }, use) => {
        const api = await pwRequest.newContext({
            baseURL: API_BASE,
            extraHTTPHeaders: {
                "Content-Type": "application/json",
            },
        });

        await use(api);
        await api.dispose();
    },
    auth: async ({ api }, use) => {
        const email = process.env.E2E_USER_EMAIL;
        const password = process.env.E2E_USER_PASSWORD;

        if (!email || !password) {
            throw new Error(
                "Missing env creds: set E2E_USER_EMAIL and E2E_USER_PASSWORD in .env"
            );
        }

        const auth = await login(api, { email, password });
        await use(auth);
    },

    authedPage: async ({ page, auth }, use) => {
        console.log("fixture page.url() before auth =", page.url());

        await applyAuthToLocalStorage(page, auth);

        console.log("fixture page.url() after auth =", page.url());
        await use(page);
    },

    authedPageWithAds: async ({ auth, page }, use) => {
        const api = await pwRequest.newContext({
            baseURL: API_BASE,
            extraHTTPHeaders: {
                "Authorization": `Bearer ${auth.token}`,
            },
        });
        const adDataIds = [];
        const adDataList: AdData[] = [
            {
                title: "Ноутбук Макбук",
                description: "Крутой ноутбук",
                price: 1000,
                quantity: 1,
                photo_url: "./photo/photo.png"
            },
            {
                title: "Ноутбук Ленова",
                description: "пользовался 10 дней",
                price: 3000,
                quantity: 1,
                photo_url: "./photo/photo.png"
            },
            {
                title: "Ноутбук Рейзер",
                description: "клавиши enter не работает",
                price: 2000,
                quantity: 1,
                photo_url: "./photo/image.png"
            },
            {
                title: "Ноутбук Хуавей",
                description: "клавиши enter не работает и зарядка только 50%",
                price: 2000,
                quantity: 1,
                photo_url: "./photo/image.png"
            }
        ];

        for (const adData of adDataList) {
            const createdAd = await createAdvertisement(api, auth, adData);
            adDataIds.push(createdAd.id);
        }
        console.log("All test advertisements created successfully");


        await applyAuthToLocalStorage(page, auth);

        console.log("fixture authedPageWithAds ready, page.url() =", page.url());

        await use({ page, adDataIds , auth, api});
    },
});

export { expect };
