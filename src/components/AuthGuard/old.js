import { useRouter } from "next/router";
import { useEffect, useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import routesConfig from "@/utils/routesConfig";
import routes from "@/utils/routes";

export default function AuthGuard({ children }) {
  const router = useRouter();
  const { authenticated, loading, keycloak, login } = useAuth();

  const routeConfig = useMemo(
    () => routesConfig[router.pathname],
    [router.pathname]
  );

  const hasAccess = useMemo(() => {
    if (!routeConfig) return true; // Public route

    if (routeConfig.guestOnly && authenticated) {
      return false;
    }

    if (routeConfig.protected && !authenticated) {
      return false;
    }

    if (routeConfig.protected && routeConfig.allowedRoles?.length > 0) {
      const clientId = keycloak?.clientId;
      const kcRoles =
        keycloak?.tokenParsed?.resource_access?.[clientId]?.roles || [];

      return routeConfig.allowedRoles.some((role) => kcRoles.includes(role));
    }

    return true;
  }, [routeConfig, authenticated, keycloak]);

  useEffect(() => {
    if (loading) return;

    if (!routeConfig) return;

    if (routeConfig.guestOnly && authenticated) {
      router.replace(routes.HOME);
      return;
    }

    if (routeConfig.protected && !authenticated) {
      login(); // redirect to Keycloak login
      return;
    }

    if (
      routeConfig.protected &&
      routeConfig.allowedRoles?.length > 0 &&
      !hasAccess
    ) {
      router.replace(routes.UNAUTHORIZED || "/unauthorized");
    }
  }, [loading, authenticated, hasAccess, routeConfig, router]);

  if (loading || (routeConfig?.protected && !hasAccess)) {
    return <div>Loading...</div>; // full-blocker during checks
  }

  return children;
}
