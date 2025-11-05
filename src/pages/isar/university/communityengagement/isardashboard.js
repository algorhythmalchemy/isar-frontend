import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardCEU from "@/container/IsarPages/University/CommunityEngagement/ISARDashboard/ISARDashboardCEU";

export default function ISARDashboardCommunityEngagementUniversity() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Community Engagement and Service University | NAAC
        </title>
        <meta
          name="description"
          content="ISAR Dashboard | Community Engagement and Service University | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Community Engagement and Service University | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Community Engagement and Service University | NAAC"
        />
      </Head>
      <ISARDashboardCEU />
    </Box>
  );
}
