import { useRouter } from "next/router";
import { useEffect, useMemo, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import routesConfig from "@/utils/routesConfig";
import routes from "@/utils/routes";
import { CircularProgress, Box } from "@mui/material";

/**
 * Normalize dynamic paths like /user/[id] to /user/:param
 */
const normalizePath = (path) => path.replace(/\[\w+\]/g, ":param");

export default function AuthGuard({ children }) {
  const router = useRouter();
  const { authenticated, loading, keycloak, login } = useAuth();
  const hasLoginAttempted = useRef(false);

  const normalizedPath = useMemo(
    () => normalizePath(router.pathname),
    [router.pathname]
  );

  const routeConfig = useMemo(() => {
    return routesConfig[normalizedPath] || routesConfig[router.pathname];
  }, [normalizedPath, router.pathname]);

  const clientId =
    process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID || "default-client";

  const hasAccess = useMemo(() => {
    if (!routeConfig) return true; // Public route

    if (routeConfig.guestOnly && authenticated) {
      return false;
    }

    if (routeConfig.protected && !authenticated) {
      return false;
    }

    if (routeConfig.protected && routeConfig.allowedRoles?.length > 0) {
      const roles = keycloak?.tokenParsed?.resource_access?.[clientId]?.roles;

      // Wait for tokenParsed to load roles
      if (!roles || !Array.isArray(roles)) return false;

      const match = routeConfig.allowedRoles.some((role) =>
        roles.includes(role)
      );

      // Dev-only logs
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
    if (loading || !routeConfig) return;

    // Redirect guest user who is authenticated
    if (routeConfig.guestOnly && authenticated) {
      router.replace(routes.HOME);
      return;
    }

    // Redirect unauthenticated user to login
    if (routeConfig.protected && !authenticated) {
      if (!hasLoginAttempted.current) {
        hasLoginAttempted.current = true;
        login(); // Redirects to Keycloak
      }
      return;
    }

    // Redirect unauthorized users (role mismatch)
    if (
      routeConfig.protected &&
      routeConfig.allowedRoles?.length > 0 &&
      !hasAccess &&
      router.pathname !== routes.UNAUTHORIZED
    ) {
      router.replace(routes.UNAUTHORIZED || "/unauthorized");
    }
  }, [loading, authenticated, hasAccess, routeConfig, router, login]);

  // Show loading while auth status is being resolved
  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  // Prevent rendering protected routes without access
  if (routeConfig?.protected && !authenticated) return null;
  if (
    routeConfig?.protected &&
    routeConfig.allowedRoles?.length > 0 &&
    !hasAccess
  )
    return null;

  return children || null;
}
