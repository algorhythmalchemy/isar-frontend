import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardTEIAFC from "@/container/IsarPages/AffiliateCollege/TeachingIntensive/ISARDashboard/ISARDashboardTEIAFC";

export default function ISARDashboardTeachingIntensiveAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Teaching Intensive Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="ISAR Dashboard | Teaching Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Teaching Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Teaching Intensive Affiliate College | NAAC"
        />
      </Head>
      <ISARDashboardTEIAFC />
    </Box>
  );
}
