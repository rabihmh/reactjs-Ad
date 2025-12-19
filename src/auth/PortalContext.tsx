import React, { createContext, useContext, useMemo, useState } from "react";

type PortalMe = {
  contactId?: string;
  status?: string;
  roles?: string[];
  email?: string;
  name?: string;
};

type PortalState = {
  me: PortalMe | null;
  isLoading: boolean;
  error: string | null;
  setMe: (me: PortalMe | null) => void;
  setLoading: (v: boolean) => void;
  setError: (e: string | null) => void;
};

const Ctx = createContext<PortalState | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [me, setMe] = useState<PortalMe | null>(null);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const value = useMemo(
    () => ({ me, isLoading, error, setMe, setLoading, setError }),
    [me, isLoading, error]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePortal() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("usePortal must be used within PortalProvider");
  return ctx;
}
