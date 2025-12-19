import React from "react";
import ReactDOM from "react-dom/client";
import {
  AuthenticationResult,
  EventMessage,
  EventType,
  PublicClientApplication
} from "@azure/msal-browser";
import { MsalProvider } from "@azure/msal-react";
import App from "./App";
import { msalConfig } from "./authConfig";
import "./styles.css";

const msalInstance = new PublicClientApplication(msalConfig);

const setActiveAccount = (result: AuthenticationResult | null): void => {
  const account = result?.account ?? msalInstance.getAllAccounts()[0];
  if (account) {
    msalInstance.setActiveAccount(account);
  }
};

const registerMsalEvents = (): void => {
  msalInstance.addEventCallback((event: EventMessage) => {
    if (event.eventType === EventType.LOGIN_SUCCESS) {
      const payload = event.payload as AuthenticationResult;
      setActiveAccount(payload);
    }
  });
};

const renderApp = (): void => {
  const rootElement = document.getElementById("root");
  if (!rootElement) return;

  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <MsalProvider instance={msalInstance}>
        <App />
      </MsalProvider>
    </React.StrictMode>
  );
};

msalInstance
  .initialize()
  .then(async () => {
    registerMsalEvents();
    try {
      const redirectResult = await msalInstance.handleRedirectPromise();
      setActiveAccount(redirectResult ?? null);
    } catch (error) {
      console.error("MSAL redirect handling failed", error);
    } finally {
      renderApp();
    }
  })
  .catch((error) => {
    console.error("MSAL initialization failed", error);
  });

