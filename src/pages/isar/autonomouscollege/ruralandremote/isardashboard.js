import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardRARATC from "@/container/IsarPages/AutonomousCollege/RuralAndRemote/ISARDashboard/ISARDashboardRARATC";

export default function ISARDashboardRuralAndRemoteAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Rural And Remote Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="ISAR Dashboard | Rural And Remote Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Rural And Remote Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Rural And Remote Autonomous College | NAAC"
        />
      </Head>
      <ISARDashboardRARATC />
    </Box>
  );
}
