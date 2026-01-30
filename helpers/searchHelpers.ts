import {expect} from "@playwright/test";

export async function validatePricesAreAscending(prices, pageName = "странице") {
    for (let i = 1; i < prices.length; i++) {
        expect(prices[i],
            `На ${pageName} цена ${prices[i]} должна быть больше или равна ${prices[i-1]} (позиции ${i-1} и ${i})`)
            .toBeGreaterThanOrEqual(prices[i-1]);
    }
}


export async function validateTitlesContainKeyword(titles, keyword = "ноутбук", pageName = "странице") {
    for (let i = 0; i < titles.length; i++) {
        expect(titles[i].toLowerCase(),
            `На ${pageName} заголовок "${titles[i]}" должен содержать "${keyword}"`)
            .toContain(keyword.toLowerCase());
    }
}
