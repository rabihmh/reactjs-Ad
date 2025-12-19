import { useMemo } from "react";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { loginRequest } from "./authConfig";
import { AuthLayout } from "./components/AuthLayout";
import { Hero } from "./components/Hero";
import { UserPanel } from "./components/UserPanel";
import { PortalProvider, usePortal } from "./auth/PortalContext";
import { AuthBootstrap } from "./auth/AuthBootstrap";

const SIGN_IN_LABEL = "Sign in";
const LOG_OUT_LABEL = "Logout";

function AuthedContent({ email, name }: { email: string; name: string }) {
  const { me } = usePortal();

  return (
    <>
      <AuthBootstrap />
      <UserPanel email={email} name={name} />

      {/* عرض بيانات CRM اللي إجت من /api/me */}
      {me && (
        <pre style={{ marginTop: 16 }}>
          {JSON.stringify(me, null, 2)}
        </pre>
      )}
    </>
  );
}

function App() {
  const { instance, accounts } = useMsal();
  const isAuthenticated = useIsAuthenticated();

  const primaryAccount = useMemo(() => {
    const active = instance.getActiveAccount();
    if (active) return active;
    return accounts[0] ?? null;
  }, [accounts, instance]);

  const handleSignIn = async () => {
    console.log("[ui] loginRedirect...");
    await instance.loginRedirect(loginRequest);
  };

  const handleLogout = async () => {
    console.log("[ui] logoutRedirect...");
    await instance.logoutRedirect();
  };

  if (!isAuthenticated || !primaryAccount) {
    return <Hero ctaLabel={SIGN_IN_LABEL} onCtaClick={handleSignIn} />;
  }

  return (
    <PortalProvider>
      <AuthLayout
        title="Netways Support Portal"
        subtitle="Secure access for customers"
        onLogout={handleLogout}
        logoutLabel={LOG_OUT_LABEL}
      >
        <AuthedContent
          email={primaryAccount.username}
          name={primaryAccount.name ?? primaryAccount.username}
        />
      </AuthLayout>
    </PortalProvider>
  );
}

export default App;
