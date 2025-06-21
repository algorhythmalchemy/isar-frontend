import React, { createContext, useContext, useMemo } from "react";

const AuthContext = createContext();

export const DummyAuthProvider = ({ children }) => {
  const dummyUser = {
    userInfo: {
      userId: "dummy-user-123",
      name: "Dummy User",
      role: "test ",
      location: "jaskdsja",
    },
  };

  const value = useMemo(() => dummyUser, []);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
