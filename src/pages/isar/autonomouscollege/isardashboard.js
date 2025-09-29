import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardATC from "@/container/IsarPages/ISARAutonomousCollege/ISARDashboard/ISARDashboardATC";

export default function ISARDashboardAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Autonomous College | NAAC</title>
        <meta
          name="description"
          content="NAAC ISAR Dashboard | Autonomous College"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC ISAR Dashboard | Autonomous College"
        />
      </Head>
      <ISARDashboardATC />
    </Box>
  );
}
