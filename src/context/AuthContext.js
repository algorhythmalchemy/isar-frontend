"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import keycloak from "@/utils/keycloak"; // Singleton Keycloak instance
import {
  clearTokenCookie,
  persistTokenInCookie,
  setTokenGetter,
} from "@/utils/authTokenManager"; // Token getter registration
import { getInstitutestatusByType } from "@/lib/axiosApiServices";
import { ROLES } from "@/utils/roles";

const AuthContext = createContext();

// A simple, full-screen loader component to display while auth is pending.
const FullScreenLoader = () => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      width: "100vw",
      backgroundColor: "#ffffff",
      position: "fixed",
      top: 0,
      left: 0,
      zIndex: 9999,
    }}
  >
    <style jsx global>{`
      @keyframes spin {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }
    `}</style>
    <svg
      style={{
        width: "60px",
        height: "60px",
        animation: "spin 1.2s linear infinite",
      }}
      viewBox="0 0 50 50"
    >
      <circle
        cx="25"
        cy="25"
        r="20"
        fill="none"
        strokeWidth="5"
        stroke="#e0e0e0"
      ></circle>
      <circle
        cx="25"
        cy="25"
        r="20"
        fill="none"
        strokeWidth="5"
        stroke="#3498db"
        strokeDasharray="31.415, 100"
      ></circle>
    </svg>
    <p style={{ marginTop: "20px", color: "#333", fontSize: "1.1rem" }}>
      Authenticating...
    </p>
  </div>
);

export const AuthProvider = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true); // Start in loading state
  const [profile, setProfile] = useState(null);
  const [roles, setRoles] = useState([]);
  const [instituteData, setInstituteData] = useState(null);
  const [userInfo, setUserInfo] = useState({
    username: null,
    userId: null,
    email: null,
    sessionId: null,
    instRole: null,
    learnerRole: null,
    subId: null,
  });

  const initialized = useRef(false);

  // Silent SSO check runs once on component mount
  useEffect(() => {
    if (typeof window === "undefined" || initialized.current) return;
    initialized.current = true;

    const checkSession = async () => {
      try {
        const auth = await keycloak.init({
          onLoad: "login-required", // This redirects to Keycloak if not logged in
          silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html`,
          pkceMethod: "S256",
          enableLogging: true,
        });

        setAuthenticated(auth);

        if (auth) {
          setTokenGetter(() => keycloak.token);
          persistTokenInCookie(keycloak.token);
          const profileData = await keycloak.loadUserProfile();
          setProfile(profileData);

          const token = keycloak.tokenParsed || {};
          const realmRoles = token?.realm_access?.roles || [];
          const clientRoles =
            token?.resource_access?.[keycloak.clientId]?.roles || [];

          setRoles([...clientRoles]);

          if (clientRoles?.[0] === ROLES.HEI && token?.family_name) {
            try {
              const res = await getInstitutestatusByType(token?.family_name);
              setInstituteData(res);
            } catch (error) {
              console.log(error);
            }
          }

          setUserInfo({
            ...token,
            name: token?.username || null,
            instituteId: token?.family_name || null,
            username: token?.preferred_username || null,
            userId: token?.sub || null,
            email: token?.email || null,
            sessionId: token?.session_state || null,
            instRole: clientRoles?.[0] || null,
            learnerRole: realmRoles?.[3] || null,
            subId: token?.sub,
          });
        }
      } catch (error) {
        console.warn("Silent SSO check failed:", error);
        setAuthenticated(false);
      } finally {
        // This is the crucial step: set loading to false after the check is complete.
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  // Manual login function
  const login = () => {
    keycloak.login({ redirectUri: window.location.href });
  };

  // Logout function
  const logout = () => {
    clearTokenCookie();
    keycloak.logout({ redirectUri: window.location.origin });
  };

  // Token refresh logic
  useEffect(() => {
    if (!authenticated) return;

    const interval = setInterval(() => {
      keycloak
        .updateToken(70)
        .then((refreshed) => {
          if (refreshed) {
            console.log("Token refreshed");
          }
        })
        .catch(() => {
          console.warn("Token refresh failed, logging out...");
          logout();
        });
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(interval);
  }, [authenticated, logout]); // Added logout to dependency array

  // --- THE FIX ---
  // While the `keycloak.init()` is running, the `loading` state is true.
  // During this time, we render the loader instead of the main application (`children`).
  if (loading) {
    return <FullScreenLoader />;
  }

  // Once `loading` becomes false, we render the `AuthContext.Provider`
  // and the rest of your application, which is now safe to display.
  return (
    <AuthContext.Provider
      value={{
        keycloak,
        authenticated,
        loading,
        profile,
        roles,
        userInfo,
        instituteData,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
