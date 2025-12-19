import { Configuration } from "@azure/msal-browser";

export const msalConfig: Configuration = {
  auth: {
    clientId: "8e88ea3b-1fc1-4c93-9bb3-0141e05ffe97",
    authority:
      "https://netwayssupport.ciamlogin.com/9d2e9994-2552-457f-ae04-1017eadd839c",
    redirectUri: "http://localhost:5173",
  },
  cache: {
    cacheLocation: "sessionStorage",
    storeAuthStateInCookie: false,
  },
};

export const loginRequest = {  scopes: ["openid", "profile", "email", "api://372a302c-2f57-44ed-834a-daf2491dedd0/api.access","api://372a302c-2f57-44ed-834a-daf2491dedd0/access_as_user"],

};
