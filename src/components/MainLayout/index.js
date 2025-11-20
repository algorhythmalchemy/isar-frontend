"use client";
import {
  Box,
  createTheme,
  CssBaseline,
  Grid,
  ThemeProvider,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Header from "../Header";
import { useAuth } from "@/context/AuthContext";
import AuthGuard from "../AuthGuard";
import NotifierProvider from "../NotifierProvider";
import GlobalAlert from "../GlobalAlert";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Sidebar from "../../container/Dashboard/Sidebar";
import { sidebarItems } from "@/container/Dashboard/data";
import NaaCLoader from "../NaaCLoader";
import ChatBot from "@/container/Chatbot";

export default function MainLayout({ children }) {
  const [activeView, setActiveView] = useState("Form");
  const themeValue = useSelector((state) => state.ui.themeValues);
  const themeMode = useSelector((state) => state.ui.themeMode);
  const { keycloak, authenticated, loading, profile, roles, userInfo, login } =
    useAuth();
  const [theme, setTheme] = useState(createTheme(themeValue));
  const loader = useSelector((state) => state.ui.loader);
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down("md"));

  useEffect(() => {
    const newTheme = createTheme(themeValue);
    setTheme(newTheme);
  }, [Boolean(themeMode), themeValue]);

  // useEffect(() => {}, [authenticated]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {loader && <NaaCLoader />}
      <NotifierProvider>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <GlobalAlert />
          {/* <AccessibilityTool /> */}
          <Header />

          <Box
            sx={{
              p: 4,
              minHeight: "85vh",
              backgroundColor: "#F2F5FB",
            }}
          >
            <Grid container spacing={2}>
              {!isMobile && (
                <Grid size={{ xs: 2, md: 2 }}>
                  <Sidebar
                    items={sidebarItems}
                    activeView={activeView}
                    setActiveView={setActiveView}
                  />
                </Grid>
              )}
              <Grid size={{ xs: 12, md: 10 }}>
                {authenticated ? (
                  <AuthGuard>{children}</AuthGuard>
                ) : (
                  <>
                    <NaaCLoader />
                    {login()}
                  </>
                )}
              </Grid>
            </Grid>

            <ChatBot />
          </Box>
        </LocalizationProvider>
      </NotifierProvider>
    </ThemeProvider>
  );
}
