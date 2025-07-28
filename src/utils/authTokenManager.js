// utils/authTokenManager.js

const TOKEN_COOKIE_NAME = "keycloak_token";
let currentTokenGetter = null;

// Helper to get a specific cookie by name
const getCookie = (name) => {
  if (typeof document === "undefined") return null; // Server-side check
  const nameEQ = name + "=";
  const ca = document.cookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === " ") c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) === 0) {
      try {
        return decodeURIComponent(c.substring(nameEQ.length, c.length));
      } catch (e) {
        console.error("Error decoding cookie:", e);
        return null;
      }
    }
  }
  return null;
};

// Helper to set a cookie
const setCookie = (name, value, options = {}) => {
  if (typeof document === "undefined") return; // Server-side check

  let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

  if (options.expires) {
    if (options.expires instanceof Date) {
      cookieString += `; expires=${options.expires.toUTCString()}`;
    } else if (typeof options.expires === "number") {
      // Assuming expires is in days for simplicity if a number
      const date = new Date();
      date.setTime(date.getTime() + options.expires * 24 * 60 * 60 * 1000);
      cookieString += `; expires=${date.toUTCString()}`;
    }
  }

  if (options.path) {
    cookieString += `; path=${options.path}`;
  }
  if (options.domain) {
    cookieString += `; domain=${options.domain}`;
  }
  if (options.secure) {
    cookieString += `; secure`;
  }
  if (options.sameSite) {
    cookieString += `; SameSite=${options.sameSite}`;
  }

  document.cookie = cookieString;
};

// Helper to remove a cookie
const removeCookie = (name, options = {}) => {
  if (typeof document === "undefined") return; // Server-side check
  const expires = new Date(0).toUTCString(); // Set expiry to past date
  let cookieString = `${encodeURIComponent(name)}=; expires=${expires}`;
  if (options.path) {
    cookieString += `; path=${options.path}`;
  }
  if (options.domain) {
    cookieString += `; domain=${options.domain}`;
  }
  document.cookie = cookieString;
};

export const persistTokenInCookie = (token) => {
  if (token) {
    // Set a reasonable expiry for the cookie. Keycloak will manage actual token validity
    // but the cookie helps with initial load and check-sso.
    // Example: expires in 1 hour (longer than default Keycloak refresh interval)
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    setCookie(TOKEN_COOKIE_NAME, token, {
      expires: expires,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
      path: "/",
    });
    console.log("Token persisted in cookie.");
  }
};

export const getTokenFromCookie = () => {
  const token = getCookie(TOKEN_COOKIE_NAME);
  if (token) {
    console.log("Token retrieved from cookie.");
  }
  return token;
};

export const clearTokenCookie = () => {
  removeCookie(TOKEN_COOKIE_NAME, { path: "/" });
  console.log("Token cookie cleared.");
};

export const setTokenGetter = (getter) => {
  currentTokenGetter = getter;
};

export const getAuthToken = () => {
  if (currentTokenGetter) {
    return currentTokenGetter();
  }
  return getTokenFromCookie();
};
