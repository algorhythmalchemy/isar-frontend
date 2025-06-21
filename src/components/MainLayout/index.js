"use client";
import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Header from "../Header";
// import AccessibilityTool from '../AccessibilityTool';
import { useAuth } from "@/context/AuthContext";
import AuthGuard from "../AuthGuard";
import NotifierProvider from "../NotifierProvider";
import GlobalAlert from "../GlobalAlert";

export default function MainLayout({ children }) {
  const themeValue = useSelector((state) => state.ui.themeValues);
  const themeMode = useSelector((state) => state.ui.themeMode);
  const { keycloak, authenticated, loading, profile, roles, userInfo } =
    useAuth();
  const [theme, setTheme] = useState(createTheme(themeValue));

  useEffect(() => {
    const newTheme = createTheme(themeValue);
    setTheme(newTheme);
  }, [Boolean(themeMode), themeValue]);

  // useEffect(() => {}, [authenticated]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NotifierProvider>
        <GlobalAlert />
        {/* <AccessibilityTool /> */}
        {/* <Header /> */}
        <Box
          sx={{
            p: 0,
            minHeight: "85vh",
          }}
        >
          {authenticated ? <AuthGuard>{children}</AuthGuard> : children}
        </Box>
      </NotifierProvider>
    </ThemeProvider>
  );
}
