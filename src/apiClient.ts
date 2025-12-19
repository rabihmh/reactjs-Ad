import axios from "axios";
import type { IPublicClientApplication } from "@azure/msal-browser";
import { loginRequest } from "./authConfig";

export function createApiClient(msal: IPublicClientApplication) {
  const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: { "Content-Type": "application/json" },
  });

  api.interceptors.request.use(async (config) => {
    const account =
      msal.getActiveAccount() ?? msal.getAllAccounts()[0] ?? null;

    console.log("[api] activeAccount:", account?.username);

    if (!account) return config;

    const tokenResult = await msal.acquireTokenSilent({
      scopes: loginRequest.scopes,
      account,
    });

    console.log("[api] acquired access token (len):", tokenResult.accessToken?.length);

    config.headers.Authorization = `Bearer ${tokenResult.accessToken}`;
    return config;
  });

  return api;
}
