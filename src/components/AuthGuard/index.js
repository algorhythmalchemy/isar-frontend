import { useRouter } from "next/router";
import { useEffect, useMemo, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import routesConfig from "@/utils/routesConfig";
import routes from "@/utils/routes";
import { CircularProgress, Box } from "@mui/material";

const normalizePath = (path) => path.replace(/\[\w+\]/g, ":param");

export default function AuthGuard({ children }) {
  const router = useRouter();
  const { authenticated, loading, keycloak, login } = useAuth();
  const hasLoginAttempted = useRef(false);

  const normalizedPath = useMemo(
    () => normalizePath(router.route),
    [router.route]
  );

  const routeConfig = useMemo(() => {
    return routesConfig[normalizedPath] || routesConfig[router.pathname];
  }, [normalizedPath, router.pathname]);

  const clientId =
    process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID || "default-client";

  const hasAccess = useMemo(() => {
    // 🚫 Treat undefined routes as restricted (no access)
    if (!routeConfig) return false;

    if (routeConfig.guestOnly && authenticated) return false;
    if (routeConfig.protected && !authenticated) return false;

    if (routeConfig.protected && routeConfig.allowedRoles?.length > 0) {
      const roles = keycloak?.tokenParsed?.resource_access?.[clientId]?.roles;
      if (!roles || !Array.isArray(roles)) return false;

      const match = routeConfig.allowedRoles.some((role) =>
        roles.includes(role)
      );

      if (process.env.NODE_ENV === "development") {
        console.log("[AuthGuard] Required Roles:", routeConfig.allowedRoles);
        console.log("[AuthGuard] User Roles:", roles);
        console.log("[AuthGuard] Has Access:", match);
      }

      return match;
    }

    return true;
  }, [routeConfig, authenticated, keycloak, clientId]);

  useEffect(() => {
    if (loading) return;

    if (!routeConfig) {
      console.warn(`[AuthGuard] No route config found for: ${router.pathname}`);
      router.replace(routes.UNAUTHORIZED);
      return;
    }

    if (routeConfig.guestOnly && authenticated) {
      router.replace(routes.HOME);
      return;
    }

    if (routeConfig.protected && !authenticated) {
      if (!hasLoginAttempted.current) {
        hasLoginAttempted.current = true;
        login();
      }
      return;
    }

    if (
      routeConfig.protected &&
      routeConfig.allowedRoles?.length > 0 &&
      !hasAccess &&
      router.pathname !== routes.UNAUTHORIZED
    ) {
      router.replace(routes.UNAUTHORIZED);
      return;
    }
  }, [loading, authenticated, hasAccess, routeConfig, router, login]);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100dvh"
      >
        <CircularProgress />
      </Box>
    );
  }

  // 🚫 Hide children for:
  // - Not authenticated
  // - Not authorized
  // - Not configured route
  if (!routeConfig || !hasAccess || (routeConfig.protected && !authenticated)) {
    return null;
  }

  return children || null;
}
