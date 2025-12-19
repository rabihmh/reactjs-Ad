import { useMemo } from "react";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { loginRequest } from "./authConfig";
import { AuthLayout } from "./components/AuthLayout";
import { Hero } from "./components/Hero";
import { UserPanel } from "./components/UserPanel";

const SIGN_IN_LABEL = "Sign in";
const LOG_OUT_LABEL = "Logout";

function App() {
  const { instance, accounts } = useMsal();
  const isAuthenticated = useIsAuthenticated();

  const primaryAccount = useMemo(() => {
    const active = instance.getActiveAccount();
    if (active) return active;
    return accounts[0] ?? null;
  }, [accounts, instance]);

  const handleSignIn = async () => {
    await instance.loginRedirect(loginRequest);
  };

  const handleLogout = async () => {
    await instance.logoutRedirect();
  };

  if (!isAuthenticated || !primaryAccount) {
    return <Hero ctaLabel={SIGN_IN_LABEL} onCtaClick={handleSignIn} />;
  }

  return (
    <AuthLayout
      title="Netways Support Portal"
      subtitle="Secure access for customers"
      onLogout={handleLogout}
      logoutLabel={LOG_OUT_LABEL}
    >
      <UserPanel
        email={primaryAccount.username}
        name={primaryAccount.name ?? primaryAccount.username}
      />
    </AuthLayout>
  );
}

export default App;

