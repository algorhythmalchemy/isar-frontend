import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardU from "@/container/IsarPages/ISARUniversity/ISARDashboard/ISARDashboardU";

export default function ISARDashboardUniversity() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | University | NAAC</title>
        <meta name="description" content="NAAC ISAR Dashboard | University" />
        <meta property="og:title" content="ISAR Dashboard | University" />
        <meta
          property="og:description"
          content="NAAC ISAR Dashboard | University"
        />
      </Head>
      <ISARDashboardU />
    </Box>
  );
}
