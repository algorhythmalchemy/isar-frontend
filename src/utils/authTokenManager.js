// utils/authTokenManager.js

let getToken = () => {
  if (typeof document !== 'undefined') {
    const match = document.cookie.match(new RegExp('(^| )kc-token=([^;]+)'));
    return match ? match[2] : null;
  }
  return null;
};

export const setTokenGetter = (fn) => {
  getToken = fn;
};

export const getAuthToken = () => {
  return getToken();
};

// Helper to persist token in cookie (client only)
export const persistTokenInCookie = (token, expiresInSeconds = 3600) => {
  if (typeof document !== 'undefined') {
    const date = new Date();
    date.setTime(date.getTime() + expiresInSeconds * 1000);
    document.cookie = `kc-token=${token}; path=/; expires=${date.toUTCString()}; secure; SameSite=Lax`;
  }
};

// Helper to clear cookie (client only)
export const clearTokenCookie = () => {
  if (typeof document !== 'undefined') {
    document.cookie = `kc-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC; secure; SameSite=Lax`;
  }
};
