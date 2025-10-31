import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardRSATC from "@/container/IsarPages/AutonomousCollege/ResearchIntensive/ISARDashboard/ISARDashboardRSATC";

export default function ISARDashboardResearchIntensiveAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Research Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="ISAR Dashboard | Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Research Intensive Autonomous College | NAAC"
        />
      </Head>
      <ISARDashboardRSATC />
    </Box>
  );
}
