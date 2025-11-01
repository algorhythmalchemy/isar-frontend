import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardRSU from "@/container/IsarPages/University/ResearchIntensive/ISARDashboard/ISARDashboardRSU";

export default function ISARDashboardResearchIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Research Intensive University | NAAC</title>
        <meta
          name="description"
          content="ISAR Dashboard | Research Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Research Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Research Intensive University | NAAC"
        />
      </Head>
      <ISARDashboardRSU />
    </Box>
  );
}
