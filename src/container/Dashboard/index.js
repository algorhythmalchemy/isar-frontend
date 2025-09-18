"use client";
import React, { useState } from "react";
import { Box, CssBaseline, createTheme, ThemeProvider } from "@mui/material";

// Import Components

// Import Data
import { sidebarItems, registrationSteps, clarificationData } from "./data";
import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
import { DummyAuthProvider } from "@/context/DummyAuthContext";

// MUI THEME
const theme = createTheme({
  palette: {
    background: { default: "#f4f6f8", paper: "#ffffff" },
    primary: { main: "#3f51b5" },
    success: { main: "#2e7d32", light: "#edf7ed", dark: "#1e4620" },
    warning: { main: "#ed6c02", light: "#fff4e5", dark: "#663c00" },
    info: { main: "#0288d1", light: "#e5f6fd", dark: "#014361" },
    action: {
      hover: "rgba(0, 0, 0, 0.04)",
    },
  },
  typography: {
    fontFamily: '"Public Sans", sans-serif',
    h5: { fontWeight: 700 },
  },
  components: {
    MuiPaper: {
      styleOverrides: { root: { borderRadius: 8, boxShadow: "none" } },
    },
  },
});

// MAIN DASHBOARD COMPONENT
const Dashboard = () => {
  const [activeView, setActiveView] = useState("Form");

  return (
    <DummyAuthProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ display: "flex" }}>
          {/* <Sidebar
            items={sidebarItems}
            activeView={activeView}
            setActiveView={setActiveView}
          /> */}
          <MainContent
            activeView={activeView}
            registrationSteps={registrationSteps}
            clarificationData={clarificationData}
          />
        </Box>
      </ThemeProvider>
    </DummyAuthProvider>
  );
};

export default Dashboard;
