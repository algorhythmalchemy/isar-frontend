import { useRouter } from "next/router";
import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import routesConfig from "@/utils/routesConfig";
import routes from "@/utils/routes";
import { CircularProgress, Box, Typography, Button } from "@mui/material";
import { ROLES } from "@/utils/roles";

const debug = process.env.NODE_ENV === "development";
const AUTH_TIMEOUT = 15000;
const MAX_REDIRECT_ATTEMPTS = 3;
const REDIRECT_COOLDOWN = 1000;

const normalizePath = (path) => {
  try {
    return path.replace(/\[+\.{0,3}(\w+)\]+/g, ":param");
  } catch (error) {
    console.error("[AuthGuard] Path normalization error:", error);
    return path;
  }
};

/** ISAR access helper — mirrors your previous logic but isolated for readability */
const canAccessIsarPath = (rawPath = "", instituteData = {}) => {
  // normalize: strip trailing slashes (except root)
  const path = rawPath !== "/" ? rawPath.replace(/\/+$/, "") : rawPath;

  const isIsarRoot = path === "/isar";
  const isPayment =
    path === "/isar/payment" || path.startsWith("/isar/payment/");
  const isProfileDetails =
    path === "/isar/profile" || path.startsWith("/isar/profile/");
  const isClarification =
    path === "/isar/clarification" || path.startsWith("/isar/clarification/?");
  const isViewSummary =
    path === "/isar/summary" || path.startsWith("/isar/summary/");
  const isCertificate =
    path === "/isar/certificate" || path.startsWith("/isar/certificate/");
  const isStudentDetails =
    path === "/isar/studentdetails" || path.startsWith("/isar/studentdetails/");
  const isDashboard =
    path === "/isar/isar-dashboard" || path.startsWith("/isar/isar-dashboard/");
  const isExtendedProfile =
    path === "/isar/extended-profile" ||
    path.startsWith("/isar/extended-profile/");
  const isExecutiveSummary =
    path === "/isar/executive-summary" ||
    path.startsWith("/isar/executive-summary/");
  const isQafForm =
    path === "/isar/qaf-form" || path.startsWith("/isar/qaf-form/");
  const isIsarPreview =
    path === "/isar/isar-preview" || path.startsWith("/isar/isar-preview/");
  const isIsarMeeting =
    path === "/isar/manage-meetings" ||
    path.startsWith("/isar/manage-meetings/");
  const isIsarReports =
    path === "/isar/reports" || path.startsWith("/isar/reports/");

  const status = instituteData?.statusISAR;

  // Sections that are accessible when status is not '-' and not 'new' and not 'saved'
  if (
    (isDashboard ||
      isViewSummary ||
      isClarification ||
      isIsarPreview ||
      isIsarMeeting ||
      isIsarReports) &&
    !["-", "new", "saved"].includes(status)
  ) {
    return true;
  }

  // Sections accessible when status exists and is 'new' or 'saved'
  if (
    (isExtendedProfile ||
      isExecutiveSummary ||
      isQafForm ||
      isStudentDetails ||
      isPayment) &&
    status !== "-" &&
    (status === "new" || status === "saved")
  ) {
    return true;
  }

  // profile is always accessible
  if (isProfileDetails) {
    return true;
  }

  // certificate only when accepted
  if (isCertificate && status === "accepted") {
    return true;
  }

  // if trying top-level /isar, let upstream logic handle (fallthrough)
  if (isIsarRoot) return true;

  // institution-type based prefix matching
  const norm = (s = "") =>
    s
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim()
      .replace(/stand[ -]?alone/g, "stand-alone");

  const institutionType = norm(instituteData?.institutionType);
  const subCategory = norm(instituteData?.subCategory);

  const isarAccessMap = {
    university: "/isar/university",
    "affiliated college": "/isar/affiliatecollege",
    "autonomous college": "/isar/autonomouscollege",
    "stand-alone institution": "/isar/autonomouscollege",
  };

  const typeKey = institutionType === "college" ? subCategory : institutionType;
  const allowedPrefix = isarAccessMap[typeKey];

  // block if there's no matching prefix or path doesn't start with allowed prefix
  if (!allowedPrefix || !path.startsWith(allowedPrefix)) {
    return false;
  }

  return true;
};

export default function AuthGuard({ children }) {
  const router = useRouter();
  const { authenticated, loading, keycloak, login, instituteData } = useAuth();

  const [authError, setAuthError] = useState(null);
  const [isTimeout, setIsTimeout] = useState(false);

  const mountedRef = useRef(false);
  const timeoutRef = useRef(null);
  const hasLoginAttempted = useRef(false);
  const lastRedirectTime = useRef(0);
  const redirectAttemptsRef = useRef(0);

  // keep normalized route and routeConfig stable
  const normalizedPath = useMemo(
    () => normalizePath(router.route),
    [router.route]
  );
  const routeConfig = useMemo(() => {
    const cfg = routesConfig?.[normalizedPath];
    if (!cfg && debug && router.pathname !== routes.UNAUTHORIZED) {
      console.warn(`[AuthGuard] No route config for: ${normalizedPath}`);
    }
    return cfg;
  }, [normalizedPath, router.pathname]);

  const clientId = useMemo(() => {
    const id = process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID || "default-client";
    if (!process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID && debug) {
      console.warn("[AuthGuard] Fallback client ID used.");
    }
    return id;
  }, []);

  // lifecycle mount/unmount
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // reset ephemeral state on route changes
  useEffect(() => {
    if (!mountedRef.current) return;
    hasLoginAttempted.current = false;
    setAuthError(null);
    setIsTimeout(false);
    redirectAttemptsRef.current = 0;
    lastRedirectTime.current = 0;
  }, [router.pathname]);

  // authentication timeout watcher
  useEffect(() => {
    if (!mountedRef.current) return;
    if (loading && !isTimeout) {
      timeoutRef.current = setTimeout(() => {
        if (mountedRef.current && loading) {
          setIsTimeout(true);
          setAuthError("Authentication service is taking too long to respond.");
        }
      }, AUTH_TIMEOUT);
      return () => clearTimeout(timeoutRef.current);
    }
  }, [loading, isTimeout]);

  // attach Keycloak handlers
  useEffect(() => {
    if (!mountedRef.current || !keycloak) return;

    const onError = (err) => {
      console.error("[AuthGuard] Keycloak error:", err);
      if (mountedRef.current)
        setAuthError("Authentication error. Please try again.");
    };

    const onTokenExpired = () => {
      // if (debug) console.log("[AuthGuard] Token expired");
      keycloak.updateToken(30).catch((err) => {
        console.error("[AuthGuard] Token refresh failed:", err);
        if (mountedRef.current)
          setAuthError("Session expired. Please log in again.");
      });
    };

    keycloak.onAuthError = onError;
    keycloak.onAuthRefreshError = onError;
    keycloak.onTokenExpired = onTokenExpired;

    return () => {
      keycloak.onAuthError = undefined;
      keycloak.onAuthRefreshError = undefined;
      keycloak.onTokenExpired = undefined;
    };
  }, [keycloak]);

  const validateRoles = useCallback((userRoles, requiredRoles) => {
    if (!Array.isArray(requiredRoles) || requiredRoles.length === 0)
      return true;
    if (!Array.isArray(userRoles)) return false;
    return requiredRoles.some((r) => userRoles.includes(r));
  }, []);

  // compute access (includes ISAR special-case)
  const hasAccess = useMemo(() => {
    if (!routeConfig) return false;
    if (routeConfig.guestOnly && authenticated) return false;
    if (routeConfig.protected && !authenticated) return false;

    if (routeConfig.protected && routeConfig.allowedRoles?.length > 0) {
      const userRoles =
        keycloak?.tokenParsed?.resource_access?.[clientId]?.roles;

      // ISAR special restriction for HEI users
      if (
        Array.isArray(userRoles) &&
        userRoles[0] === ROLES.HEI &&
        instituteData &&
        router.pathname.startsWith("/isar")
      ) {
        const ok = canAccessIsarPath(router.pathname, instituteData);
        if (!ok) return false;
      }

      if (!userRoles) {
        if (debug) console.warn(`[AuthGuard] No roles for ${clientId}`);
        return false;
      }

      return validateRoles(userRoles, routeConfig.allowedRoles);
    }

    return true;
  }, [
    routeConfig,
    authenticated,
    keycloak,
    clientId,
    validateRoles,
    instituteData,
    router.pathname,
  ]);

  // safe router.replace with cooldown and attempt limit
  const safeRouterReplace = useCallback(
    async (path, reason = "") => {
      const now = Date.now();
      if (now - lastRedirectTime.current < REDIRECT_COOLDOWN) return false;
      if (redirectAttemptsRef.current >= MAX_REDIRECT_ATTEMPTS) {
        setAuthError("Navigation failed. Please refresh the page.");
        return false;
      }

      try {
        if (debug)
          // console.log(`[AuthGuard] Redirecting to ${path} - ${reason}`);
          lastRedirectTime.current = now;
        redirectAttemptsRef.current += 1;
        await router.replace(path);
        return true;
      } catch (err) {
        console.error("[AuthGuard] Redirect failed:", err);
        setAuthError("Navigation failed. Please try again.");
        return false;
      }
    },
    [router]
  );

  // main authorization side-effects
  useEffect(() => {
    if (!mountedRef.current) return;
    if (loading || keycloak == null || typeof authenticated === "undefined")
      return;
    if (authError || isTimeout) return;

    if (!routeConfig) {
      if (router.pathname !== routes.UNAUTHORIZED) {
        safeRouterReplace(routes.UNAUTHORIZED, "Missing route config");
      }
      return;
    }

    if (routeConfig.guestOnly && authenticated) {
      const homeConfig = routesConfig?.[routes.HOME];
      if (!homeConfig || (homeConfig.protected && !hasAccess)) {
        setAuthError("Home route inaccessible. Contact support.");
        return;
      }
      safeRouterReplace(routes.HOME, "Authenticated user on guest route");
      return;
    }

    if (routeConfig.protected && !authenticated) {
      if (!hasLoginAttempted.current) {
        hasLoginAttempted.current = true;
        Promise.resolve()
          .then(() => login())
          .catch((err) => {
            console.error("[AuthGuard] Login failed:", err);
            hasLoginAttempted.current = false;
            setAuthError("Login failed. Please try again.");
          });
      }
      return;
    }

    if (
      routeConfig.protected &&
      routeConfig.allowedRoles?.length > 0 &&
      !hasAccess &&
      router.pathname !== routes.UNAUTHORIZED
    ) {
      safeRouterReplace(routes.UNAUTHORIZED, "Insufficient roles");
    }
  }, [
    loading,
    authenticated,
    keycloak,
    hasAccess,
    routeConfig,
    router.pathname,
    login,
    safeRouterReplace,
    authError,
    isTimeout,
  ]);

  const handleRetry = useCallback(() => {
    setAuthError(null);
    setIsTimeout(false);
    redirectAttemptsRef.current = 0;
    hasLoginAttempted.current = false;
    lastRedirectTime.current = 0;

    if (keycloak && !authenticated) {
      Promise.resolve()
        .then(() => login())
        .catch((err) => {
          console.error("[AuthGuard] Retry login failed:", err);
          setAuthError("Retry failed. Please refresh.");
        });
    }
  }, [keycloak, authenticated, login]);

  // Render states (unchanged UI/UX)
  if (
    (loading || keycloak == null || typeof authenticated === "undefined") &&
    !authError &&
    !isTimeout
  ) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        minHeight="100dvh"
        gap={2}
      >
        <CircularProgress />
        <Typography variant="body2" color="text.secondary">
          Authenticating...
        </Typography>
      </Box>
    );
  }

  if (authError || isTimeout) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        minHeight="100dvh"
        gap={2}
        p={4}
      >
        <Typography variant="h6" color="error" textAlign="center">
          {authError || "Authentication Timeout"}
        </Typography>
        <Typography variant="body2" color="text.secondary" textAlign="center">
          {isTimeout
            ? "The authentication service is taking too long to respond."
            : "An error occurred during authentication."}
        </Typography>
        <Box display="flex" gap={2}>
          <Button variant="contained" onClick={handleRetry}>
            Try Again
          </Button>
          <Button variant="outlined" onClick={() => window.location.reload()}>
            Refresh Page
          </Button>
        </Box>
      </Box>
    );
  }

  if (!routeConfig || !hasAccess) {
    const isRoleIssue = routeConfig?.protected && authenticated && !hasAccess;
    return (
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        minHeight="100dvh"
        gap={2}
        p={4}
      >
        <Typography variant="h6" color="error">
          Access Denied
        </Typography>
        <Typography variant="body2" color="text.secondary" textAlign="center">
          {isRoleIssue
            ? "You don't have the required permissions to view this page."
            : "You do not have permission to view this page."}
        </Typography>
        {authenticated && (
          <Button variant="outlined" onClick={() => router.push(routes.HOME)}>
            Go to Home
          </Button>
        )}
      </Box>
    );
  }

  return children || null;
}
