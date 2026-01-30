import { APIRequestContext } from "@playwright/test";
import { AdData, AuthResponse } from "./types";
import * as fs from "node:fs";
import * as path from "node:path";

// хелпер предназначен для создания объявлений с переданными данными
export async function createAdvertisement(
    api: APIRequestContext,
    auth: AuthResponse,
    adData: AdData
) {
    const photoBuffer = fs.readFileSync(adData.photo_url);
    const response = await api.post("https://testboard.avito.com/api/v1/advertisement", {
        headers: {
            "Authorization": `Bearer ${auth.token}`,
        },
        multipart: {
            "title": adData.title,
            "description": adData.description,
            "price": adData.price.toString(),
            "quantity": adData.quantity.toString(),
            "photos": {
                name: path.basename(adData.photo_url),
                mimeType: "image/png",
                buffer: photoBuffer
            }
        }
    });
    if (!response.ok()) {
        throw new Error(`Failed to create ad: ${response.status()} ${await response.text()}`);
    }
    console.log(response.json);

    return await response.json();
}
