"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import keycloak from "@/utils/keycloak"; // Singleton Keycloak instance
import {
  clearTokenCookie,
  persistTokenInCookie,
  setTokenGetter,
} from "@/utils/authTokenManager"; // Token getter registration

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [roles, setRoles] = useState([]);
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

  // ✅ Silent SSO check once
  useEffect(() => {
    if (typeof window === "undefined" || initialized.current) return;
    initialized.current = true;

    const checkSession = async () => {
      try {
        const auth = await keycloak.init({
          onLoad: "login-required",
          silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html`,
          pkceMethod: "S256",
          enableLogging: true,
        });

        setAuthenticated(auth);

        if (auth) {
          setTokenGetter(() => keycloak.token); // ✅ Register global token getter
          persistTokenInCookie(keycloak.token);
          const profileData = await keycloak.loadUserProfile();
          setProfile(profileData);

          const token = keycloak.tokenParsed || {};
          const realmRoles = token?.realm_access?.roles || [];
          const clientRoles =
            token?.resource_access?.[keycloak.clientId]?.roles || [];

          // setRoles([...realmRoles, ...clientRoles]);
          setRoles([...clientRoles]);
          console.log("token", keycloak.token);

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
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  // 🔐 Manual login
  const login = () => {
    keycloak.login({ redirectUri: window.location.href });
  };

  // 🚪 Logout
  const logout = () => {
    clearTokenCookie();

    // keycloak.logout({ redirectUri: "https://naacweb-dcstaging.hyderabad.cdac.in" });
    keycloak.logout({ redirectUri: window.location.origin });
  };

  // ♻️ Token refresh every 5 minutes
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
  }, [authenticated]);

  return (
    <AuthContext.Provider
      value={{
        keycloak,
        authenticated,
        loading,
        profile,
        roles,
        userInfo,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
