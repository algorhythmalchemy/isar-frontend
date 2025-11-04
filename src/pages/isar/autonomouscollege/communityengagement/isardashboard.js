import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardCEATC from "@/container/IsarPages/AutonomousCollege/CommunityEngagement/ISARDashboard/ISARDashboardCEATC";

export default function ISARDashboardCommunityEngagementAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Community Engagement and Service Autonomous College |
          NAAC
        </title>
        <meta
          name="description"
          content="ISAR Dashboard | Community Engagement and Service Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Community Engagement and Service Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Community Engagement and Service Autonomous College | NAAC"
        />
      </Head>
      <ISARDashboardCEATC />
    </Box>
  );
}
