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

export default function AuthGuard({ children }) {
  const router = useRouter();
  const { authenticated, loading, keycloak, login, instituteData } = useAuth();

  const [authError, setAuthError] = useState(null);
  const [isTimeout, setIsTimeout] = useState(false);
  const [redirectAttempts, setRedirectAttempts] = useState(0);

  const mountedRef = useRef(false);
  const timeoutRef = useRef(null);
  const hasLoginAttempted = useRef(false);
  const lastRedirectTime = useRef(0);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (mountedRef.current) {
      hasLoginAttempted.current = false;
      setAuthError(null);
      setIsTimeout(false);
      setRedirectAttempts(0);
      lastRedirectTime.current = 0;
    }
  }, [router.pathname]);

  useEffect(() => {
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

  useEffect(() => {
    if (keycloak && mountedRef.current) {
      const onError = (err) => {
        console.error("[AuthGuard] Keycloak error:", err);
        if (mountedRef.current)
          setAuthError("Authentication error. Please try again.");
      };

      keycloak.onAuthError = onError;
      keycloak.onTokenExpired = () => {
        if (debug) console.log("[AuthGuard] Token expired");
        keycloak.updateToken(30).catch((err) => {
          console.error("[AuthGuard] Token refresh failed:", err);
          if (mountedRef.current)
            setAuthError("Session expired. Please log in again.");
        });
      };
      keycloak.onAuthRefreshError = onError;

      return () => {
        keycloak.onAuthError = undefined;
        keycloak.onTokenExpired = undefined;
        keycloak.onAuthRefreshError = undefined;
      };
    }
  }, [keycloak]);

  const normalizedPath = useMemo(() => {
    return normalizePath(router.route);
  }, [router.route]);

  const routeConfig = useMemo(() => {
    const config = routesConfig?.[normalizedPath];
    if (!config && debug && router.pathname !== routes.UNAUTHORIZED) {
      console.warn(`[AuthGuard] No route config for: ${normalizedPath}`);
    }
    return config;
  }, [normalizedPath, router.pathname]);

  const clientId = useMemo(() => {
    const id = process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID || "default-client";
    if (!process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID && debug) {
      console.warn("[AuthGuard] Fallback client ID used.");
    }
    return id;
  }, []);

  const validateRoles = useCallback((userRoles, requiredRoles) => {
    if (!Array.isArray(requiredRoles) || requiredRoles.length === 0)
      return true;
    if (!Array.isArray(userRoles)) return false;
    return requiredRoles.some((role) => userRoles.includes(role));
  }, []);

  const hasAccess = useMemo(() => {
    if (!routeConfig) return false;
    if (routeConfig.guestOnly && authenticated) return false;
    if (routeConfig.protected && !authenticated) return false;

    if (routeConfig.protected && routeConfig.allowedRoles?.length > 0) {
      const userRoles =
        keycloak?.tokenParsed?.resource_access?.[clientId]?.roles;

      /*  // ISAR restriction applies only to HEI users navigating under /isar
      if (
        userRoles?.[0] === ROLES.HEI &&
        instituteData &&
        router.pathname.startsWith("/isar")
      ) {
        // Normalize path: strip trailing slashes except root
        const rawPath = router.pathname;
        const path = rawPath !== "/" ? rawPath.replace(/\/+$/, "") : rawPath;

        const isIsarRoot = path === "/isar";
        const isPayment =
          path === "/isar/payment" || path.startsWith("/isar/payment/");

        const isProfileDetails =
          path === "/isar/profile" || path.startsWith("/isar/profile/");

        const isClarification =
          path === "/isar/clarification" ||
          path.startsWith("/isar/clarification/?");

        const isSummary =
          path === "/isar/summary" || path.startsWith("/isar/summary/");

        const isStudentDetails =
          path === "/isar/studentdetails" ||
          path.startsWith("/isar/studentdetails/");

        if (
          !(
            isIsarRoot ||
            isPayment ||
            isProfileDetails ||
            isStudentDetails ||
            isClarification ||
            isSummary
          )
        ) {
          const norm = (s = "") =>
            s
              .toLowerCase()
              .replace(/\s+/g, " ")
              .trim()
              .replace(/stand[ -]?alone/g, "stand-alone");

          const institutionType = norm(instituteData.institutionType);
          const instituteDiscipline = norm(instituteData.instituteDiscipline);
          const subCategory = norm(instituteData.subCategory);
          if (debug) {
            console.log("institutionType", institutionType);
            console.log("subCategory", subCategory);
            console.log("instituteDiscipline", instituteDiscipline);
          }
          const isarUniversityAccessMap = {
            general: "/isar/university",
            "health science": `${routes.ISAR_HS_UNIVERSITY}`,
            "skill intensive": `${routes.ISAR_SK_UNIVERSITY}`,
            "legal education": `${routes.ISAR_LE_UNIVERSITY}`,
            "research intensive": `${routes.ISAR_RS_UNIVERSITY}`,
            "community engagement and service": `${routes.ISAR_CE_UNIVERSITY}`,
            "teaching intensive": `${routes.ISAR_TEI_UNIVERSITY}`,
            "multi disciplinary education and research intensive": `${routes.ISAR_MLT_UNIVERSITY}`,
            "rural and remote location": `${routes.ISAR_RAR_UNIVERSITY}`,
          };

          const isarCollegeAffility = {
            general: "/isar/affiliatecollege",
            "legal education": "/isar/leagalaffiliatecollege",
            "teacher education": "/isar/teacheraffilityeducationcollege",
            "health science": "/isar/healthsciencecolleges",
            "teaching intensive": "/isar/teachingintensiveaffilitycollege",
            "community engagement and service":
              "/isar/communityengagementaftcollege",
          };

          const isarCollegeAutonomous = {
            general: "/isar/autonomouscollege",
            "legal education": "/isar/leagalaffiliatecollege",
            "teaching intensive": "/isar/teachingintensiveautonomouscollege",
            "community engagement and service":
              "/isar/communityengagementaucollege",
          };

          const allowedPrefix =
            institutionType === "college"
              ? subCategory == "autonomous college"
                ? isarCollegeAutonomous[instituteDiscipline]
                : isarCollegeAffility[instituteDiscipline]
              : isarUniversityAccessMap[instituteDiscipline];
          console.log(allowedPrefix, "allowedPrefix");

          console.log(!allowedPrefix || !path.startsWith(allowedPrefix));

          if (!allowedPrefix || !path.startsWith(allowedPrefix)) {
            return false; // block if route not allowed for this institution type/subcategory
          }
        }
      } */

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
    router,
  ]);

  const safeRouterReplace = useCallback(
    async (path, reason = "") => {
      const now = Date.now();
      if (now - lastRedirectTime.current < REDIRECT_COOLDOWN) return false;
      if (redirectAttempts >= MAX_REDIRECT_ATTEMPTS) {
        setAuthError("Navigation failed. Please refresh the page.");
        return false;
      }

      try {
        if (debug)
          console.log(`[AuthGuard] Redirecting to ${path} - ${reason}`);
        lastRedirectTime.current = now;
        setRedirectAttempts((prev) => prev + 1);
        await router.replace(path);
        return true;
      } catch (err) {
        console.error("[AuthGuard] Redirect failed:", err);
        setAuthError("Navigation failed. Please try again.");
        return false;
      }
    },
    [router, redirectAttempts]
  );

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
    if (debug)
      console.warn(`[AuthGuard] hasAccess ${hasAccess} for ${router.pathname}`);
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
    setRedirectAttempts(0);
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
