import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardHSAFC from "@/container/IsarPages/ISARAffiliateCollege/HealthScience/ISARDashboard/ISARDashboardHSAFC";

export default function ISARDashboardHealthScienceAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Health Science Affiliate College | NAAC</title>
        <meta
          name="description"
          content="ISAR Dashboard | Health Science Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Health Science Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Health Science Affiliate College | NAAC"
        />
      </Head>
      <ISARDashboardHSAFC />
    </Box>
  );
}
