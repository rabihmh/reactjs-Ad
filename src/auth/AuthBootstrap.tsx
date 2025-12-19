import { useEffect } from "react";
import { useMsal } from "@azure/msal-react";
import { createApiClient } from "../apiClient";
import { usePortal } from "./PortalContext";

export function AuthBootstrap() {
  const { instance } = useMsal();
  const { me, setMe, isLoading, setLoading, error, setError } = usePortal();

  useEffect(() => {
    const run = async () => {
      // إذا already loaded ما نعيد
      if (me || isLoading) return;

      try {
        setLoading(true);
        setError(null);

        console.log("[bootstrap] calling /api/me ...");

        const api = createApiClient(instance);
        const res = await api.get("/api/me");

        console.log("[bootstrap] /api/me response:", res.data);

        setMe(res.data);
      } catch (e: any) {
        console.error("[bootstrap] /api/me failed:", e);
        setError(e?.message ?? "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [instance, me, isLoading, setMe, setLoading, setError]);

  if (isLoading) return <div className="card">Loading profile…</div>;
  if (error) return <div className="card">Error: {error}</div>;

  return null; // ما بعرض شي إذا تمام
}
