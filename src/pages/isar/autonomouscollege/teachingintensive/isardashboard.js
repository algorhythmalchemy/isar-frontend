import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardTEIATC from "@/container/IsarPages/AutonomousCollege/TeachingIntensive/ISARDashboard/ISARDashboardTEIATC";

export default function ISARDashboardTeachingIntensiveAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Teaching Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="ISAR Dashboard | Teaching Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Teaching Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Teaching Intensive Autonomous College | NAAC"
        />
      </Head>
      <ISARDashboardTEIATC />
    </Box>
  );
}
