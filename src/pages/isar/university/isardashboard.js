import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardU from "@/container/IsarPages/ISARUniversity/General/ISARDashboard/ISARDashboardU";

export default function ISARDashboardUniversity() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | University | NAAC</title>
        <meta name="description" content="ISAR Dashboard | University | NAAC" />
        <meta
          property="og:title"
          content="ISAR Dashboard | University | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | University | NAAC"
        />
      </Head>
      <ISARDashboardU />
    </Box>
  );
}
