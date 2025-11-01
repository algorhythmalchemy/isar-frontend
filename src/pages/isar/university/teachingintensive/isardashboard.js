import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardTEIU from "@/container/IsarPages/University/TeachingIntensive/ISARDashboard/ISARDashboardTEIU";

export default function ISARDashboardTeachingIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Teaching Intensive University | NAAC</title>
        <meta
          name="description"
          content="ISAR Dashboard | Teaching Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Teaching Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Teaching Intensive University | NAAC"
        />
      </Head>
      <ISARDashboardTEIU />
    </Box>
  );
}
