import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardHSU from "@/container/IsarPages/University/HealthScience/ISARDashboard/ISARDashboardHSU";

export default function ISARDashboardHealthScienceUniversity() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Health Science University | NAAC</title>
        <meta
          name="description"
          content="ISAR Dashboard | Health Science University | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Health Science University | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Health Science University | NAAC"
        />
      </Head>
      <ISARDashboardHSU />
    </Box>
  );
}
