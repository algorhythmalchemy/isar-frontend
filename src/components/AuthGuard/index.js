import { useRouter } from "next/router";
import { useEffect, useMemo, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import routesConfig from "@/utils/routesConfig";
import routes from "@/utils/routes";
import { CircularProgress, Box, Typography } from "@mui/material";

const normalizePath = (path) => path.replace(/\[+\.{0,3}(\w+)\]+/g, ":param");

const debug = process.env.NODE_ENV === "development";

export default function AuthGuard({ children }) {
  const router = useRouter();
  const { authenticated, loading, keycloak, login } = useAuth();
  const hasLoginAttempted = useRef(false);

  useEffect(() => {
    hasLoginAttempted.current = false;
  }, [router.pathname]);

  const normalizedPath = useMemo(
    () => normalizePath(router.route),
    [router.route]
  );

  const routeConfig = useMemo(() => {
    const config = routesConfig[normalizedPath];

    if (!config && debug && router.pathname !== routes.UNAUTHORIZED) {
      console.warn(
        `[AuthGuard] No route config found for: "${normalizedPath}"`
      );
    }

    return config;
  }, [normalizedPath]);

  const clientId =
    process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID || "default-client";

  const hasAccess = useMemo(() => {
    if (!routeConfig) return false;

    if (routeConfig.guestOnly && authenticated) return false;
    if (routeConfig.protected && !authenticated) return false;

    // 🔐 Check roles if required
    if (routeConfig.protected && routeConfig.allowedRoles?.length > 0) {
      const roles = keycloak?.tokenParsed?.resource_access?.[clientId]?.roles;

      if (!Array.isArray(roles)) {
        if (debug) {
          console.warn(
            `[AuthGuard] Keycloak roles not found or invalid for clientId: "${clientId}"`
          );
        }
        return false;
      }

      const match = routeConfig.allowedRoles.some((role) =>
        roles.includes(role)
      );

      if (debug) {
        console.log("[AuthGuard] Required Roles:", routeConfig.allowedRoles);
        console.log("[AuthGuard] User Roles:", roles);
        console.log("[AuthGuard] Has Access:", match);
      }

      return match;
    }

    return true;
  }, [routeConfig, authenticated, keycloak, clientId]);

  useEffect(() => {
    if (loading || keycloak == null || typeof authenticated === "undefined")
      return;

    if (!routeConfig) {
      if (router.pathname !== routes.UNAUTHORIZED) {
        router.replace(routes.UNAUTHORIZED);
      }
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
  }, [loading, authenticated, keycloak, hasAccess, routeConfig, router, login]);

  if (loading || keycloak == null || typeof authenticated === "undefined") {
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

  if (!routeConfig || !hasAccess) {
    return (
      <Box p={4} textAlign="center">
        <Typography variant="h6" color="error">
          Access Denied
        </Typography>
        <Typography variant="body2">
          You do not have permission to view this page.
        </Typography>
      </Box>
    );
  }

  return children || null;
}
