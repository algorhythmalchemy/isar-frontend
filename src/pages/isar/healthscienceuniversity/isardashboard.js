import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardHSU from "@/container/IsarPages/ISARHealthScienceUniversity/ISARDashboard/ISARDashboardHSU";

export default function ISARDashboardHSUniversity() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Health Science University | NAAC</title>
        <meta
          name="description"
          content="NAAC ISAR Dashboard | Health Science University"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Health Science University"
        />
        <meta
          property="og:description"
          content="NAAC ISAR Dashboard | Health Science University"
        />
      </Head>
      <ISARDashboardHSU />
    </Box>
  );
}
