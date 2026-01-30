import { APIRequestContext } from "@playwright/test";
import { AuthResponse } from "./types";

//хелпер для удаления объявления по id
export async function deleteAdvertisement(
    api: APIRequestContext,
    auth: AuthResponse,
    idAd: string
) {
    const response = await api.delete("https://testboard.avito.com/api/v1/advertisement", {
        headers: {
            "Authorization": `Bearer ${auth.token}`,
        },
        params: {
            id: idAd
        }
    });

    if (response.status() === 204 || response.status() === 200) {
        return { success: true, id: idAd };
    }

    throw new Error(`DELETE failed: ${response.status()} ${response.statusText()}`);
}
