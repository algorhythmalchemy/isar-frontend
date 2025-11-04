import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardCEAFC from "@/container/IsarPages/AffiliateCollege/CommunityEngagement/ISARDashboard/ISARDashboardCEAFC";

export default function ISARDashboardCommunityEngagementAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Community Engagement and Service Affiliate College |
          NAAC
        </title>
        <meta
          name="description"
          content="ISAR Dashboard | Community Engagement and Service Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Community Engagement and Service Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Community Engagement and Service Affiliate College | NAAC"
        />
      </Head>
      <ISARDashboardCEAFC />
    </Box>
  );
}
